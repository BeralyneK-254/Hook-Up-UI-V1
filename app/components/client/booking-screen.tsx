"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Star, MapPin, Calendar, Phone, MessageCircle, CheckCircle, XCircle, AlertCircle } from "lucide-react"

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
      providerName: "Sarah Johnson",
      clientName: "John Doe",
      service: "Companion Service",
      date: "2024-01-20",
      time: "19:00",
      location: "Westlands, Nairobi",
      status: "pending",
      amount: 2500,
      rating: null,
      phone: "+254712345678",
      avatar: "/placeholder.svg",
    },
    {
      id: "2",
      providerName: "Mike Wilson",
      clientName: "Jane Smith",
      service: "Event Companion",
      date: "2024-01-18",
      time: "18:00",
      location: "Karen, Nairobi",
      status: "confirmed",
      amount: 3000,
      rating: null,
      phone: "+254723456789",
      avatar: "/placeholder.svg",
    },
    {
      id: "3",
      providerName: "Lisa Chen",
      clientName: "Bob Johnson",
      service: "Dinner Companion",
      date: "2024-01-15",
      time: "20:00",
      location: "Kilimani, Nairobi",
      status: "completed",
      amount: 2000,
      rating: 5,
      phone: "+254734567890",
      avatar: "/placeholder.svg",
    },
    {
      id: "4",
      providerName: "David Brown",
      clientName: "Alice Wilson",
      service: "Social Event",
      date: "2024-01-12",
      time: "16:00",
      location: "CBD, Nairobi",
      status: "cancelled",
      amount: 1500,
      rating: null,
      phone: "+254745678901",
      avatar: "/placeholder.svg",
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
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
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

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg border">
        <Tabs value={activeFilter} onValueChange={setActiveFilter}>
          <div className="overflow-x-auto scrollbar-hide">
            <TabsList className="inline-flex h-12 items-center justify-start w-max bg-transparent p-1 mx-4">
              <TabsTrigger
                value="all"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="pending"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                Pending
              </TabsTrigger>
              <TabsTrigger
                value="confirmed"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                Confirmed
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                Completed
              </TabsTrigger>
              <TabsTrigger
                value="cancelled"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                Cancelled
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Clock className="w-12 h-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-500 text-center">
                {activeFilter === "all"
                  ? "You don't have any bookings yet."
                  : `No ${activeFilter} bookings at the moment.`}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredBookings.map((booking) => (
            <Card key={booking.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    {/* Left Section - Provider/Client Info */}
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={booking.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {getInitials(userRole === "client" ? booking.providerName : booking.clientName)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {userRole === "client" ? booking.providerName : booking.clientName}
                        </h3>
                        <p className="text-sm text-gray-600 truncate">{booking.service}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {booking.date} at {booking.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate max-w-[120px]">{booking.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Section - Status and Actions */}
                    <div className="flex flex-col sm:items-end gap-3">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(booking.status)}
                        <Badge className={`${getStatusColor(booking.status)} border-0`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </Badge>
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
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t">
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                      <MessageCircle className="w-4 h-4" />
                      Chat
                    </Button>
                    <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                      <Phone className="w-4 h-4" />
                      Call
                    </Button>
                    {booking.status === "pending" && userRole === "provider" && (
                      <>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          Accept
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-200 hover:bg-red-50 bg-transparent"
                        >
                          Decline
                        </Button>
                      </>
                    )}
                    {booking.status === "completed" && !booking.rating && userRole === "client" && (
                      <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                        Rate Service
                      </Button>
                    )}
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
