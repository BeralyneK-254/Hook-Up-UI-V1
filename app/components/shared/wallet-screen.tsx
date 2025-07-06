"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Wallet, ArrowUpRight, ArrowDownLeft, CreditCard, Smartphone, Calendar } from "lucide-react"

interface WalletScreenProps {
  userRole: "client" | "provider" | "bnb_owner"
}

interface Transaction {
  id: string
  type: "credit" | "debit"
  description: string
  amount: number
  date: string
  status: "completed" | "pending" | "failed"
  reference?: string
}

export default function WalletScreen({ userRole }: WalletScreenProps) {
  const [withdrawAmount, setWithdrawAmount] = useState("")
  const [mpesaNumber, setMpesaNumber] = useState("")

  // Mock wallet data based on user role
  const walletBalance = userRole === "client" ? 5200 : userRole === "provider" ? 12500 : 8900

  const transactions: Transaction[] = [
    {
      id: "1",
      type: userRole === "client" ? "debit" : "credit",
      description: userRole === "client" ? "Booking Payment - Sarah Johnson" : "Service Payment from John Doe",
      amount: 2500,
      date: "2024-01-20",
      status: "completed",
      reference: "TXN001",
    },
    {
      id: "2",
      type: userRole === "client" ? "debit" : "credit",
      description: userRole === "client" ? "Platform Fee" : "BnB Booking Payment",
      amount: userRole === "client" ? 200 : 3000,
      date: "2024-01-18",
      status: "completed",
      reference: "TXN002",
    },
    {
      id: "3",
      type: "credit",
      description: "Wallet Top-up via M-Pesa",
      amount: 5000,
      date: "2024-01-15",
      status: "completed",
      reference: "TXN003",
    },
    {
      id: "4",
      type: "debit",
      description: "Withdrawal to M-Pesa",
      amount: 1500,
      date: "2024-01-12",
      status: "pending",
      reference: "TXN004",
    },
  ]

  const handleWithdraw = async () => {
    if (!withdrawAmount || !mpesaNumber) {
      alert("Please fill in all fields")
      return
    }

    const amount = Number.parseFloat(withdrawAmount)
    if (amount > walletBalance) {
      alert("Insufficient balance")
      return
    }

    try {
      // Process withdrawal
      console.log("Processing withdrawal:", { amount, mpesaNumber })
      alert("Withdrawal request submitted successfully!")
      setWithdrawAmount("")
      setMpesaNumber("")
    } catch (error) {
      alert("Withdrawal failed. Please try again.")
    }
  }

  const getTransactionIcon = (type: string) => {
    return type === "credit" ? (
      <ArrowDownLeft className="w-4 h-4 text-green-600" />
    ) : (
      <ArrowUpRight className="w-4 h-4 text-red-600" />
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Wallet Balance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5" />
            Wallet Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600 mb-2">KES {walletBalance.toLocaleString()}</p>
            <p className="text-gray-600">Available Balance</p>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="withdraw">Withdraw</TabsTrigger>
          <TabsTrigger value="topup">Top Up</TabsTrigger>
        </TabsList>

        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        {getTransactionIcon(transaction.type)}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-3 h-3" />
                          {transaction.date}
                          {transaction.reference && (
                            <>
                              <span>•</span>
                              <span>Ref: {transaction.reference}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${transaction.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                        {transaction.type === "credit" ? "+" : "-"}KES {transaction.amount}
                      </p>
                      <Badge className={getStatusColor(transaction.status)}>{transaction.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="withdraw" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Withdraw to M-Pesa
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="amount">Amount (KES)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  max={walletBalance}
                />
                <p className="text-sm text-gray-600 mt-1">Available: KES {walletBalance.toLocaleString()}</p>
              </div>

              <div>
                <Label htmlFor="mpesa">M-Pesa Number</Label>
                <Input
                  id="mpesa"
                  placeholder="254XXXXXXXXX"
                  value={mpesaNumber}
                  onChange={(e) => setMpesaNumber(e.target.value)}
                />
              </div>

              <div className="bg-yellow-50 p-3 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Withdrawals are processed within 5-10 minutes. A small processing fee may
                  apply.
                </p>
              </div>

              <Button
                onClick={handleWithdraw}
                className="w-full bg-purple-600 hover:bg-purple-700"
                disabled={!withdrawAmount || !mpesaNumber}
              >
                Withdraw KES {withdrawAmount || "0"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topup" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Top Up Wallet
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1000, 2000, 5000, 10000].map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    className="h-16 flex flex-col bg-transparent"
                    onClick={() => console.log(`Top up KES ${amount}`)}
                  >
                    <span className="text-lg font-bold">KES {amount}</span>
                  </Button>
                ))}
              </div>

              <div>
                <Label htmlFor="customAmount">Custom Amount</Label>
                <Input id="customAmount" type="number" placeholder="Enter custom amount" />
              </div>

              <div className="space-y-2">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  <Smartphone className="w-4 h-4 mr-2" />
                  Pay with M-Pesa
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Pay with Card
                </Button>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-800">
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
