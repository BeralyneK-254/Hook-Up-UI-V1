"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Smartphone,
  Calendar,
  RefreshCw,
  AlertCircle,
} from "lucide-react"

interface WalletScreenProps {
  userRole: "client" | "provider" | "bnb_owner"
}

interface Transaction {
  transaction_id: string
  user_id: string
  counterparty_id?: string
  amount: number
  transaction_type: string
  status: string
  created_at: string
  service_id?: string
  reference?: string
}

interface WithdrawalHistory {
  withdrawal_id: string
  amount: number
  phone_number: string
  created_at: string
  status: string
}

export default function WalletScreen({ userRole }: WalletScreenProps) {
  const [walletBalance, setWalletBalance] = useState(0)
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [mpesaNumber, setMpesaNumber] = useState("")
  const [topupAmount, setTopupAmount] = useState("")
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [withdrawalHistory, setWithdrawalHistory] = useState<WithdrawalHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isWithdrawing, setIsWithdrawing] = useState(false)
  const [isToppingUp, setIsToppingUp] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchWalletData()
  }, [])

  const fetchWalletData = async () => {
    setIsLoading(true)
    setError("")
    try {
      const token = localStorage.getItem("hookup_token")
      if (!token) {
        setError("Authentication required")
        return
      }

      // Get user profile to extract user ID
      const profileResponse = await fetch("/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!profileResponse.ok) {
        throw new Error("Failed to get user profile")
      }

      const userData = await profileResponse.json()
      const userId = userData.id

      // Fetch wallet balance
      const balanceResponse = await fetch(`/api/wallet/balance?user_id=${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (balanceResponse.ok) {
        const balanceData = await balanceResponse.json()
        setWalletBalance(balanceData.balance || 0)
      }

      // Fetch payment history
      const historyResponse = await fetch(`/api/wallet/payment-history?user_id=${userId}&limit=20`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (historyResponse.ok) {
        const historyData = await historyResponse.json()
        setTransactions(historyData.transactions || [])
      }

      // Fetch withdrawal history
      const withdrawalResponse = await fetch(`/api/wallet/withdrawal-history?user_id=${userId}&limit=20`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (withdrawalResponse.ok) {
        const withdrawalData = await withdrawalResponse.json()
        setWithdrawalHistory(withdrawalData.history || [])
      }
    } catch (error) {
      console.error("Error fetching wallet data:", error)
      setError("Failed to load wallet data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleWithdraw = async () => {
    if (!withdrawAmount || !mpesaNumber) {
      setError("Please fill in all fields")
      return
    }

    const amount = Number.parseFloat(withdrawAmount)
    if (amount <= 0) {
      setError("Amount must be positive")
      return
    }

    if (amount > walletBalance) {
      setError("Insufficient balance")
      return
    }

    setIsWithdrawing(true)
    setError("")
    setSuccess("")

    try {
      const token = localStorage.getItem("hookup_token")
      const profileResponse = await fetch("/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const userData = await profileResponse.json()

      const response = await fetch("/api/wallet/withdraw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: userData.id,
          amount: amount,
          phoneNumber: mpesaNumber,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSuccess("Withdrawal request submitted successfully!")
        setWithdrawAmount("")
        setMpesaNumber("")
        // Refresh wallet data
        fetchWalletData()
      } else {
        setError(data.message || "Withdrawal failed. Please try again.")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setIsWithdrawing(false)
    }
  }

  const handleTopUp = async (amount: number) => {
    setIsToppingUp(true)
    setError("")
    setSuccess("")

    try {
      const token = localStorage.getItem("hookup_token")
      const profileResponse = await fetch("/api/auth/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const userData = await profileResponse.json()

      // Generate a unique transaction ID
      const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

      const response = await fetch("/api/wallet/credit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: userData.id,
          amount: amount,
          transactionId: transactionId,
          source: "M-PESA",
          reference: "Wallet top-up",
          payerName: userData.fullName,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSuccess(`Wallet topped up with KES ${amount} successfully!`)
        setTopupAmount("")
        // Refresh wallet data
        fetchWalletData()
      } else {
        setError(data.message || "Top-up failed. Please try again.")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setIsToppingUp(false)
    }
  }

  const getTransactionIcon = (type: string) => {
    return type === "CREDIT" ? (
      <ArrowDownLeft className="w-4 h-4 text-green-600" />
    ) : (
      <ArrowUpRight className="w-4 h-4 text-red-600" />
    )
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
      case "success":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading wallet...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Error/Success Messages */}
      {error && (
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-200 bg-green-50">
          <AlertCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">{success}</AlertDescription>
        </Alert>
      )}

      {/* Wallet Balance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-base sm:text-lg">
            <div className="flex items-center gap-2">
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
              Wallet Balance
            </div>
            <Button variant="ghost" size="sm" onClick={fetchWalletData} disabled={isLoading} className="h-8 w-8 p-0">
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-bold text-purple-600 mb-2">KES {walletBalance.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Available Balance</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 h-9 sm:h-10">
          <TabsTrigger value="transactions" className="text-xs sm:text-sm">
            Transactions
          </TabsTrigger>
          <TabsTrigger value="withdraw" className="text-xs sm:text-sm">
            Withdraw
          </TabsTrigger>
          <TabsTrigger value="topup" className="text-xs sm:text-sm">
            Top Up
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base sm:text-lg">Transaction History</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3 sm:space-y-4">
                {transactions.length > 0 ? (
                  transactions.map((transaction) => (
                    <div
                      key={transaction.transaction_id}
                      className="flex items-center justify-between p-3 sm:p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                          {getTransactionIcon(transaction.transaction_type)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm sm:text-base truncate">
                            {transaction.reference || transaction.transaction_type}
                          </p>
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                            <Calendar className="w-3 h-3" />
                            <span className="truncate">{new Date(transaction.created_at).toLocaleDateString()}</span>
                            <span>•</span>
                            <span className="truncate">ID: {transaction.transaction_id.slice(-8)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-2">
                        <p
                          className={`font-bold text-sm sm:text-base ${
                            transaction.transaction_type === "CREDIT" ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {transaction.transaction_type === "CREDIT" ? "+" : "-"}KES {transaction.amount.toFixed(2)}
                        </p>
                        <Badge className={`${getStatusColor(transaction.status)} text-xs`}>{transaction.status}</Badge>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Wallet className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No transactions yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdraw" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <Smartphone className="w-4 h-4 sm:w-5 sm:h-5" />
                Withdraw to M-Pesa
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div>
                <Label htmlFor="amount" className="text-sm">
                  Amount (KES)
                </Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  max={walletBalance}
                  className="mt-1"
                />
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Available: KES {walletBalance.toLocaleString()}</p>
              </div>

              <div>
                <Label htmlFor="mpesa" className="text-sm">
                  M-Pesa Number
                </Label>
                <Input
                  id="mpesa"
                  placeholder="254XXXXXXXXX"
                  value={mpesaNumber}
                  onChange={(e) => setMpesaNumber(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="text-xs sm:text-sm text-yellow-800">
                  <strong>Note:</strong> Withdrawals are processed within 5-10 minutes. A small processing fee may
                  apply.
                </p>
              </div>

              <Button
                onClick={handleWithdraw}
                className="w-full bg-purple-600 hover:bg-purple-700"
                disabled={!withdrawAmount || !mpesaNumber || isWithdrawing}
              >
                {isWithdrawing ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  `Withdraw KES ${withdrawAmount || "0"}`
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topup" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                Top Up Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[1000, 2000, 5000, 10000].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    className="h-12 sm:h-16 flex flex-col bg-transparent text-xs sm:text-sm"
                    onClick={() => handleTopUp(amount)}
                    disabled={isToppingUp}
                  >
                    <span className="text-sm sm:text-lg font-bold">KES {amount}</span>
                  </Button>
                ))}
              </div>

              <div>
                <Label htmlFor="customAmount" className="text-sm">
                  Custom Amount
                </Label>
                <Input
                  id="customAmount"
                  type="number"
                  placeholder="Enter custom amount"
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div className="space-y-2">
                <Button
                  className="w-full bg-green-600 hover:bg-green-700"
                  onClick={() => topupAmount && handleTopUp(Number.parseFloat(topupAmount))}
                  disabled={!topupAmount || isToppingUp}
                >
                  {isToppingUp ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Smartphone className="w-4 h-4 mr-2" />
                      Pay with M-Pesa
                    </>
                  )}
                </Button>
                <Button variant="outline" className="w-full bg-transparent" disabled>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Pay with Card (Coming Soon)
                </Button>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs sm:text-sm text-blue-800">
                  <strong>Secure Payment:</strong> All transactions are encrypted and secure. Your payment information
                  is never stored.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
