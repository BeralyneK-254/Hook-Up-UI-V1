"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Building, Plus, Edit, Trash2, Calendar, Wallet, User, LogOut, MapPin, Star, Eye } from "lucide-react"

import BnBManagement from "./bnb-management"
import WalletScreen from "../shared/wallet-screen"
import ProfileScreen from "../shared/profile-screen"

interface BnBOwnerDashboardProps {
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

interface BnB {
  id: string
  name: string
  location: string
  price: number
  rating: number
  reviewCount: number
  images: string[]
  isAvailable: boolean
  totalBookings: number
  monthlyEarnings: number
}

export default function BnBOwnerDashboard({ user, onLogout }: BnBOwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard")

  // Mock BnB data
  const bnbs: BnB[] = [
    {
      id: "1",
      name: "Cozy Downtown Apartment",
      location: "Westlands, Nairobi",
      price: 3500,
      rating: 4.8,
      reviewCount: 24,
      images: ["/placeholder.svg?height=200&width=300"],
      isAvailable: true,
      totalBookings: 45,
      monthlyEarnings: 52500,
    },
    {
      id: "2",
      name: "Luxury City Suite",
      location: "CBD, Nairobi",
      price: 5000,
      rating: 4.9,
      reviewCount: 18,
      images: ["/placeholder.svg?height=200&width=300"],
      isAvailable: true,
      totalBookings: 32,
      monthlyEarnings: 48000,
    },
  ]

  const stats = {
    totalBnBs: bnbs.length,
    totalBookings: bnbs.reduce((sum, bnb) => sum + bnb.totalBookings, 0),
    monthlyEarnings: bnbs.reduce((sum, bnb) => sum + bnb.monthlyEarnings, 0),
    averageRating: bnbs.reduce((sum, bnb) => sum + bnb.rating, 0) / bnbs.length,
  }

  const recentBookings = [
    {
      id: "1",
      bnbName: "Cozy Downtown Apartment",
      clientName: "John Doe",
      checkIn: "2024-01-20",
      checkOut: "2024-01-21",
      amount: 3500,
      status: "confirmed",
    },
    {
      id: "2",
      bnbName: "Luxury City Suite",
      clientName: "Jane Smith",
      checkIn: "2024-01-18",
      checkOut: "2024-01-19",
      amount: 5000,
      status: "completed",
    },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Building className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total BnBs</p>
                      <p className="text-xl font-bold">{stats.totalBnBs}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-green-600" />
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
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Wallet className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Monthly Earnings</p>
                      <p className="text-xl font-bold">KES {stats.monthlyEarnings.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Average Rating</p>
                      <p className="text-xl font-bold">{stats.averageRating.toFixed(1)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* My BnBs */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>My BnBs</CardTitle>
                  <Button onClick={() => setActiveTab("manage")} className="bg-purple-600 hover:bg-purple-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New BnB
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bnbs.map((bnb) => (
                    <Card key={bnb.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <img
                            src={bnb.images[0] || "/placeholder.svg"}
                            alt={bnb.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-semibold">{bnb.name}</h3>
                                <div className="flex items-center gap-1 text-sm text-gray-600">
                                  <MapPin className="w-3 h-3" />
                                  {bnb.location}
                                </div>
                              </div>
                              <Badge variant={bnb.isAvailable ? "default" : "secondary"}>
                                {bnb.isAvailable ? "Available" : "Unavailable"}
                              </Badge>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                                {bnb.rating} ({bnb.reviewCount})
                              </div>
                              <span className="font-bold text-purple-600">KES {bnb.price}/night</span>
                            </div>

                            <div className="flex gap-2 mt-3">
                              <Button size="sm" variant="outline">
                                <Eye className="w-3 h-3 mr-1" />
                                View
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="text-red-600 hover:text-red-700 bg-transparent"
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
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
                          <p className="text-sm text-gray-600">{booking.bnbName}</p>
                          <p className="text-xs text-gray-500">
                            {booking.checkIn} - {booking.checkOut}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={booking.status === "completed" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                        <p className="text-sm font-medium mt-1">KES {booking.amount}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )
      case "manage":
        return <BnBManagement />
      case "bookings":
        return (
          <Card>
            <CardHeader>
              <CardTitle>BnB Bookings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{booking.bnbName}</h3>
                        <p className="text-gray-600">Guest: {booking.clientName}</p>
                      </div>
                      <Badge variant={booking.status === "completed" ? "default" : "secondary"}>{booking.status}</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Check-in:</span> {booking.checkIn}
                      </div>
                      <div>
                        <span className="font-medium">Check-out:</span> {booking.checkOut}
                      </div>
                      <div>
                        <span className="font-medium">Amount:</span> KES {booking.amount}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      case "wallet":
        return <WalletScreen userRole="bnb_owner" />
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
                <Building className="w-4 h-4 text-purple-600" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">HookUp BnB</h1>
            </div>
            <div className="flex items-center gap-4">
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
                <Building className="w-4 h-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="manage" className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Manage BnBs
              </TabsTrigger>
              <TabsTrigger value="bookings" className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Bookings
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
