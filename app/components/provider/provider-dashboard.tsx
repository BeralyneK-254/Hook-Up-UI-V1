"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Activity, Clock, Star, MessageCircle, Wallet, User, LogOut, Heart, Calendar } from "lucide-react"

import BookingScreen from "../client/booking-screen"
import ChatScreen from "../shared/chat-screen"
import WalletScreen from "../shared/wallet-screen"
import ProfileScreen from "../shared/profile-screen"

interface ProviderDashboardProps {
  user: {
    id: string
    email: string
    fullName: string
    phone: string
    role: "client" | "provider" | "bnb_owner"
    isVerified: boolean
    profileImage?: string
    location?: string
    bio?: string
    interests?: string[]
  }
  onLogout: () => void
}

export default function ProviderDashboard({ user, onLogout }: ProviderDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isActive, setIsActive] = useState(true)

  const stats = {
    totalBookings: 45,
    completedBookings: 42,
    averageRating: 4.8,
    totalEarnings: 126000,
    thisMonthEarnings: 18500,
    pendingRequests: 3,
  }

  const recentBookings = [
    {
      id: "1",
      clientName: "John Doe",
      service: "Companion Service",
      date: "2024-01-20",
      time: "19:00",
      status: "pending",
      amount: 2500,
    },
    {
      id: "2",
      clientName: "Jane Smith",
      service: "Event Companion",
      date: "2024-01-18",
      time: "18:30",
      status: "confirmed",
      amount: 3000,
    },
  ]

  const reviews = [
    {
      id: "1",
      clientName: "Alice Johnson",
      rating: 5,
      comment: "Excellent service! Very professional and friendly.",
      date: "2024-01-15",
    },
    {
      id: "2",
      clientName: "Bob Wilson",
      rating: 4,
      comment: "Great experience, would recommend.",
      date: "2024-01-12",
    },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Availability Toggle */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Availability Status
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{isActive ? "Active" : "Inactive"}</span>
                    <Switch checked={isActive} onCheckedChange={setIsActive} />
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  {isActive
                    ? "You are currently visible to clients and can receive booking requests."
                    : "You are currently offline and won't receive new booking requests."}
                </p>
              </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Bookings</p>
                      <p className="text-xl font-bold">{stats.totalBookings}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Average Rating</p>
                      <p className="text-xl font-bold">{stats.averageRating}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Wallet className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">This Month</p>
                      <p className="text-xl font-bold">KES {stats.thisMonthEarnings.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Pending Requests</p>
                      <p className="text-xl font-bold">{stats.pendingRequests}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Booking Requests */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Booking Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>
                            {booking.clientName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{booking.clientName}</p>
                          <p className="text-sm text-gray-600">{booking.service}</p>
                          <p className="text-xs text-gray-500">
                            {booking.date} at {booking.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={booking.status === "pending" ? "secondary" : "default"}>{booking.status}</Badge>
                        <p className="text-sm font-medium mt-1">KES {booking.amount}</p>
                        {booking.status === "pending" && (
                          <div className="flex gap-2 mt-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              Accept
                            </Button>
                            <Button size="sm" variant="outline">
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="text-xs">
                              {review.clientName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{review.clientName}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                            />
                          ))}
                          <span className="text-xs text-gray-600 ml-1">{review.date}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">"{review.comment}"</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case "bookings":
        return <BookingScreen userRole="provider" />
      case "chat":
        return <ChatScreen userRole="provider" />
      case "wallet":
        return <WalletScreen userRole="provider" />
      case "profile":
        return <ProfileScreen user={user} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-purple-600" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">HookUp Provider</h1>
            </div>
            <div className="flex items-center gap-4">
              <Badge
                variant="outline"
                className={isActive ? "text-green-600 border-green-200" : "text-gray-600 border-gray-200"}
              >
                {isActive ? "Active" : "Inactive"}
              </Badge>
              <Badge variant="outline" className="text-green-600 border-green-200">
                {user.isVerified ? "Verified" : "Unverified"}
              </Badge>
              <Avatar>
                <AvatarImage src={user.profileImage || "/placeholder.svg"} />
                <AvatarFallback>
                  {user.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5 bg-transparent">
              <TabsTrigger value="dashboard" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="bookings" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Bookings
              </TabsTrigger>
              <TabsTrigger value="chat" className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="wallet" className="flex items-center gap-2">
                <Wallet className="w-4 h-4" />
                Wallet
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Profile
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">{renderTabContent()}</div>
    </div>
  )
}
