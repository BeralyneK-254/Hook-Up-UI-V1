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
  Building2,
  TrendingUp,
  Calendar,
  Filter,
} from "lucide-react"

interface WalletScreenProps {
  userRole: "client" | "provider" | "bnb_owner"
}

export default function WalletScreen({ userRole }: WalletScreenProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [topUpAmount, setTopUpAmount] = useState("")

  const walletBalance = 5200
  const pendingEarnings = userRole === "provider" ? 1800 : 0

  const transactions = [
    {
      id: "1",
      type: "payment",
      description: "Booking Payment - Sarah Johnson",
      amount: -2500,
      date: "2024-01-20",
      status: "completed",
      reference: "TXN001",
    },
    {
      id: "2",
      type: "fee",
      description: "Platform Fee",
      amount: -200,
      date: "2024-01-18",
      status: "completed",
      reference: "TXN002",
    },
    {
      id: "3",
      type: "topup",
      description: "Wallet Top-up via M-Pesa",
      amount: 5000,
      date: "2024-01-15",
      status: "completed",
      reference: "TXN003",
    },
    {
      id: "4",
      type: "withdrawal",
      description: "Withdrawal to M-Pesa",
      amount: -1500,
      date: "2024-01-12",
      status: "pending",
      reference: "TXN004",
    },
  ]

  const quickTopUpAmounts = [500, 1000, 2000, 5000]

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "payment":
        return <ArrowUpRight className="w-4 h-4 text-red-500" />
      case "topup":
        return <ArrowDownLeft className="w-4 h-4 text-green-500" />
      case "withdrawal":
        return <ArrowUpRight className="w-4 h-4 text-red-500" />
      case "fee":
        return <Minus className="w-4 h-4 text-orange-500" />
      default:
        return <ArrowUpRight className="w-4 h-4 text-gray-500" />
    }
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
      {/* Wallet Balance Card */}
      <Card className="bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6" />
              <h2 className="text-lg font-semibold">Wallet Balance</h2>
            </div>
            <Button variant="secondary" size="sm" className="text-purple-800">
              <Plus className="w-4 h-4 mr-1" />
              Top Up
            </Button>
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-bold">KES {walletBalance.toLocaleString()}</p>
            {pendingEarnings > 0 && (
              <p className="text-purple-200">Pending Earnings: KES {pendingEarnings.toLocaleString()}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Plus className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-sm font-medium">Top Up</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Minus className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-sm font-medium">Withdraw</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-sm font-medium">Analytics</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <p className="text-sm font-medium">History</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="topup">Top Up</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Recent Transactions
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-1" />
                  Filter
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getTransactionIcon(transaction.type)}
                      <div>
                        <p className="font-medium text-sm">{transaction.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-gray-500">{transaction.date}</p>
                          <span className="text-xs text-gray-400">•</span>
                          <p className="text-xs text-gray-500">Ref: {transaction.reference}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-sm ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                        {transaction.amount > 0 ? "+" : ""}KES {Math.abs(transaction.amount)}
                      </p>
                      <Badge className={`${getStatusColor(transaction.status)} text-xs mt-1`}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topup" className="space-y-4">
          {/* Top Up Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Add Money to Wallet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Quick Amounts */}
              <div>
                <p className="text-sm font-medium mb-2">Quick Top-up</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quickTopUpAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      onClick={() => setTopUpAmount(amount.toString())}
                      className="h-12"
                    >
                      KES {amount}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Custom Amount */}
              <div>
                <p className="text-sm font-medium mb-2">Custom Amount</p>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  className="mb-4"
                />
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <p className="text-sm font-medium">Payment Method</p>
                <div className="space-y-2">
                  <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">M-Pesa</p>
                          <p className="text-sm text-gray-600">Pay with your mobile money</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">Card Payment</p>
                          <p className="text-sm text-gray-600">Visa, Mastercard accepted</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="cursor-pointer hover:bg-gray-50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <Building2 className="w-5 h-5 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">Bank Transfer</p>
                          <p className="text-sm text-gray-600">Direct bank transfer</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Button className="w-full bg-purple-600 hover:bg-purple-700" disabled={!topUpAmount}>
                Add KES {topUpAmount || "0"} to Wallet
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          {/* Transaction History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Transaction History
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-1" />
                  Filter
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      {getTransactionIcon(transaction.type)}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{transaction.description}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-xs text-gray-500">{transaction.date}</p>
                          <span className="text-xs text-gray-400">•</span>
                          <p className="text-xs text-gray-500">Ref: {transaction.reference}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-sm ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                        {transaction.amount > 0 ? "+" : ""}KES {Math.abs(transaction.amount)}
                      </p>
                      <Badge className={`${getStatusColor(transaction.status)} text-xs mt-1`}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
