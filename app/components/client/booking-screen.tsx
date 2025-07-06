"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, MapPin, Star, MessageCircle, Phone, Calendar, CheckCircle, XCircle, AlertCircle } from "lucide-react"

// Utility to safely get initials from a possibly-undefined string
const getInitials = (name?: string) =>
  (name ?? "")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

interface BookingScreenProps {
  userRole: "client" | "provider" | "bnb_owner"
}

export default function BookingScreen({ userRole }: BookingScreenProps) {
  const [activeFilter, setActiveFilter] = useState("all")

  const bookings = [
    {
      id: "1",
      clientName: "John Doe",
      providerName: "Sarah Johnson",
      service: "Companion Service",
      date: "2024-01-20",
      time: "19:00",
      location: "Westlands, Nairobi",
      status: "pending",
      amount: 2500,
      rating: null,
      clientImage: "/placeholder-user.jpg",
      providerImage: "/placeholder-user.jpg",
    },
    {
      id: "2",
      clientName: "Jane Smith",
      providerName: "Mike Wilson",
      service: "Event Companion",
      date: "2024-01-15",
      time: "18:30",
      location: "Karen, Nairobi",
      status: "confirmed",
      amount: 3000,
      rating: null,
      clientImage: "/placeholder-user.jpg",
      providerImage: "/placeholder-user.jpg",
    },
    {
      id: "3",
      clientName: "Bob Johnson",
      providerName: "Lisa Brown",
      service: "Dinner Companion",
      date: "2024-01-10",
      time: "20:00",
      location: "CBD, Nairobi",
      status: "completed",
      amount: 2000,
      rating: 5,
      clientImage: "/placeholder-user.jpg",
      providerImage: "/placeholder-user.jpg",
    },
    {
      id: "4",
      clientName: "Alice Wilson",
      providerName: "Tom Davis",
      service: "Social Event",
      date: "2024-01-05",
      time: "17:00",
      location: "Kilimani, Nairobi",
      status: "cancelled",
      amount: 1500,
      rating: null,
      clientImage: "/placeholder-user.jpg",
      providerImage: "/placeholder-user.jpg",
    },
  ]

  const filteredBookings = bookings.filter((booking) => {
    if (activeFilter === "all") return true
    return booking.status === activeFilter
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-blue-500" />
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "confirmed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            My Bookings
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Mobile-Responsive Filter Tabs */}
      <Card>
        <CardContent className="p-3 sm:p-6">
          <Tabs value={activeFilter} onValueChange={setActiveFilter}>
            <div className="overflow-x-auto">
              <TabsList className="grid w-full grid-cols-5 bg-gray-100 p-1 min-w-max">
                <TabsTrigger value="all" className="text-xs sm:text-sm px-2 sm:px-4 py-2 whitespace-nowrap">
                  All
                </TabsTrigger>
                <TabsTrigger value="pending" className="text-xs sm:text-sm px-2 sm:px-4 py-2 whitespace-nowrap">
                  Pending
                </TabsTrigger>
                <TabsTrigger value="confirmed" className="text-xs sm:text-sm px-2 sm:px-4 py-2 whitespace-nowrap">
                  Confirmed
                </TabsTrigger>
                <TabsTrigger value="completed" className="text-xs sm:text-sm px-2 sm:px-4 py-2 whitespace-nowrap">
                  Complete
                </TabsTrigger>
                <TabsTrigger value="cancelled" className="text-xs sm:text-sm px-2 sm:px-4 py-2 whitespace-nowrap">
                  Cancelled
                </TabsTrigger>
              </TabsList>
            </div>
          </Tabs>
        </CardContent>
      </Card>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-600">
                {activeFilter === "all"
                  ? "You don't have any bookings yet."
                  : `No ${activeFilter} bookings at the moment.`}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map((booking) => (
            <Card key={booking.id} className="overflow-hidden">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Left Section - User Info */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <Avatar className="w-12 h-12 sm:w-16 sm:h-16">
                      <AvatarImage src={userRole === "client" ? booking.providerImage : booking.clientImage} />
                      <AvatarFallback>
                        {getInitials(userRole === "client" ? booking.providerName : booking.clientName)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {userRole === "client" ? booking.providerName : booking.clientName}
                      </h3>
                      <p className="text-sm text-gray-600 truncate">{booking.service}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {booking.date} at {booking.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500 truncate">{booking.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Status & Actions */}
                  <div className="flex flex-col sm:items-end gap-3">
                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <div
                        className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}
                      >
                        {getStatusIcon(booking.status)}
                        <span className="capitalize">{booking.status}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-purple-600">KES {booking.amount}</p>
                        {booking.rating && (
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < booking.rating! ? "text-yellow-400 fill-current" : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 w-full sm:w-auto">
                      <Button variant="outline" size="sm" className="flex-1 sm:flex-none bg-transparent">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        <span className="text-xs">Chat</span>
                      </Button>
                      {booking.status === "confirmed" && (
                        <Button variant="outline" size="sm" className="flex-1 sm:flex-none bg-transparent">
                          <Phone className="w-3 h-3 mr-1" />
                          <span className="text-xs">Call</span>
                        </Button>
                      )}
                      {booking.status === "pending" && userRole === "provider" && (
                        <Button size="sm" className="flex-1 sm:flex-none bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          <span className="text-xs">Accept</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
