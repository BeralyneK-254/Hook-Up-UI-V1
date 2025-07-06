"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Wallet,
  Plus,
  Minus,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Smartphone,
  TrendingUp,
  Eye,
  EyeOff,
} from "lucide-react"

interface WalletScreenProps {
  userRole: "client" | "provider" | "bnb_owner"
}

export default function WalletScreen({ userRole }: WalletScreenProps) {
  const [showBalance, setShowBalance] = useState(true)
  const [topUpAmount, setTopUpAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")

  const balance = 5200
  const transactions = [
    {
      id: "1",
      type: "debit",
      description: "Booking Payment - Sarah Johnson",
      amount: 2500,
      date: "2024-01-20",
      reference: "TXN001",
      status: "completed",
    },
    {
      id: "2",
      type: "debit",
      description: "Platform Fee",
      amount: 200,
      date: "2024-01-18",
      reference: "TXN002",
      status: "completed",
    },
    {
      id: "3",
      type: "credit",
      description: "Wallet Top-up via M-Pesa",
      amount: 5000,
      date: "2024-01-15",
      reference: "TXN003",
      status: "completed",
    },
    {
      id: "4",
      type: "debit",
      description: "Withdrawal to M-Pesa",
      amount: 1500,
      date: "2024-01-12",
      reference: "TXN004",
      status: "pending",
    },
  ]

  const quickTopUpAmounts = [500, 1000, 2000, 5000]

  return (
    <div className="space-y-6">
      {/* Wallet Balance Card */}
      <Card className="bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6" />
              <h2 className="text-lg font-semibold">Wallet Balance</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBalance(!showBalance)}
              className="text-white hover:bg-white/20 p-2"
            >
              {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </Button>
          </div>
          <div className="text-3xl font-bold mb-2">{showBalance ? `KES ${balance.toLocaleString()}` : "KES ****"}</div>
          <p className="text-purple-200 text-sm">Available for spending</p>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <Button className="w-full bg-green-600 hover:bg-green-700 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Top Up
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <Button variant="outline" className="w-full flex items-center gap-2 bg-transparent">
              <Minus className="w-4 h-4" />
              Withdraw
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Wallet Actions Tabs */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <Tabs defaultValue="topup" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="topup" className="flex items-center gap-2">
                <ArrowDownLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Top Up</span>
                <span className="sm:hidden">Add</span>
              </TabsTrigger>
              <TabsTrigger value="withdraw" className="flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4" />
                <span className="hidden sm:inline">Withdraw</span>
                <span className="sm:hidden">Send</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="topup" className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Amount (KES)</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                />
              </div>

              {/* Quick Amount Buttons - Mobile Responsive */}
              <div>
                <label className="block text-sm font-medium mb-2">Quick amounts</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quickTopUpAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      size="sm"
                      onClick={() => setTopUpAmount(amount.toString())}
                      className="text-xs sm:text-sm"
                    >
                      KES {amount}
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Payment Method</label>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-3 p-4 bg-transparent">
                    <Smartphone className="w-5 h-5 text-green-600" />
                    <div className="text-left">
                      <div className="font-medium">M-Pesa</div>
                      <div className="text-sm text-gray-500">Pay with your mobile money</div>
                    </div>
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-3 p-4 bg-transparent">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <div className="text-left">
                      <div className="font-medium">Card Payment</div>
                      <div className="text-sm text-gray-500">Visa, Mastercard</div>
                    </div>
                  </Button>
                </div>
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700">Top Up Wallet</Button>
            </TabsContent>

            <TabsContent value="withdraw" className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Amount (KES)</label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                />
                <p className="text-sm text-gray-500 mt-1">Available: KES {balance.toLocaleString()}</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Withdraw to</label>
                <Button variant="outline" className="w-full justify-start gap-3 p-4 bg-transparent">
                  <Smartphone className="w-5 h-5 text-green-600" />
                  <div className="text-left">
                    <div className="font-medium">M-Pesa</div>
                    <div className="text-sm text-gray-500">254792194938</div>
                  </div>
                </Button>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Withdrawals may take 1-3 business days to process. A small processing fee may
                  apply.
                </p>
              </div>

              <Button className="w-full">Withdraw Funds</Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Transaction History
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "credit" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      }`}
                    >
                      {transaction.type === "credit" ? (
                        <ArrowDownLeft className="w-5 h-5" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-900 truncate">{transaction.description}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-1">
                        <p className="text-sm text-gray-500">{transaction.date}</p>
                        <p className="text-xs text-gray-400">Ref: {transaction.reference}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`font-bold ${transaction.type === "credit" ? "text-green-600" : "text-red-600"}`}>
                      {transaction.type === "credit" ? "+" : "-"}KES {transaction.amount}
                    </p>
                    <Badge variant={transaction.status === "completed" ? "default" : "secondary"} className="mt-1">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
