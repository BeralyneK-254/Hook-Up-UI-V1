"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, MapPin, Star, Calendar, CheckCircle, XCircle, AlertCircle, Building } from "lucide-react"

interface BookingScreenProps {
  userRole: "client" | "provider"
}

interface Booking {
  id: string
  providerName?: string
  clientName?: string
  service: string
  date: string
  time: string
  status: "pending" | "confirmed" | "completed" | "cancelled"
  amount: number
  location: string
  bnbBooked?: boolean
  bnbName?: string
  rating?: number
  review?: string
}

export default function BookingScreen({ userRole }: BookingScreenProps) {
  const [activeTab, setActiveTab] = useState("pending")

  // Mock bookings data
  const bookings: Booking[] = [
    {
      id: "1",
      providerName: userRole === "client" ? "Sarah Johnson" : undefined,
      clientName: userRole === "provider" ? "John Doe" : undefined,
      service: "Companion Service",
      date: "2024-01-20",
      time: "19:00",
      status: "pending",
      amount: 2500,
      location: "Westlands, Nairobi",
      bnbBooked: true,
      bnbName: "Cozy Downtown Apartment",
    },
    {
      id: "2",
      providerName: userRole === "client" ? "Mike Wilson" : undefined,
      clientName: userRole === "provider" ? "Jane Smith" : undefined,
      service: "Event Companion",
      date: "2024-01-18",
      time: "18:30",
      status: "confirmed",
      amount: 3000,
      location: "Karen, Nairobi",
      bnbBooked: false,
    },
    {
      id: "3",
      providerName: userRole === "client" ? "Emma Davis" : undefined,
      clientName: userRole === "provider" ? "Mike Johnson" : undefined,
      service: "Dinner Companion",
      date: "2024-01-15",
      time: "20:00",
      status: "completed",
      amount: 2800,
      location: "CBD, Nairobi",
      bnbBooked: true,
      bnbName: "Luxury City Suite",
      rating: 5,
      review: "Excellent service, very professional and friendly!",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "completed":
        return <CheckCircle className="w-4 h-4 text-blue-500" />
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleBookingAction = (bookingId: string, action: "accept" | "reject" | "cancel") => {
    console.log(`${action} booking:`, bookingId)
    // Handle booking action
  }

  const filteredBookings = bookings.filter((booking) => {
    if (activeTab === "all") return true
    return booking.status === activeTab
  })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            {userRole === "client" ? "My Bookings" : "Booking Requests"}
          </CardTitle>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4 mt-6">
          {filteredBookings.map((booking) => (
            <Card key={booking.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback>
                      {userRole === "client"
                        ? booking.providerName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")
                        : booking.clientName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold">
                          {userRole === "client" ? booking.providerName : booking.clientName}
                        </h3>
                        <p className="text-gray-600">{booking.service}</p>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(booking.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(booking.status)}
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </div>
                        </Badge>
                        <p className="text-lg font-bold text-purple-600 mt-1">KES {booking.amount}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        {booking.date} at {booking.time}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {booking.location}
                      </div>
                      {booking.bnbBooked && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building className="w-4 h-4" />
                          {booking.bnbName}
                        </div>
                      )}
                    </div>

                    {booking.status === "completed" && booking.rating && (
                      <div className="bg-gray-50 p-3 rounded-lg mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${i < booking.rating! ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm font-medium">{booking.rating}/5</span>
                        </div>
                        {booking.review && <p className="text-sm text-gray-700">"{booking.review}"</p>}
                      </div>
                    )}

                    <div className="flex gap-2">
                      {booking.status === "pending" && userRole === "provider" && (
                        <>
                          <Button
                            onClick={() => handleBookingAction(booking.id, "accept")}
                            className="bg-green-600 hover:bg-green-700"
                            size="sm"
                          >
                            Accept
                          </Button>
                          <Button onClick={() => handleBookingAction(booking.id, "reject")} variant="outline" size="sm">
                            Reject
                          </Button>
                        </>
                      )}

                      {booking.status === "pending" && userRole === "client" && (
                        <Button onClick={() => handleBookingAction(booking.id, "cancel")} variant="outline" size="sm">
                          Cancel Request
                        </Button>
                      )}

                      {booking.status === "confirmed" && (
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      )}

                      {booking.status === "completed" && userRole === "client" && !booking.rating && (
                        <Button className="bg-purple-600 hover:bg-purple-700" size="sm">
                          Leave Review
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredBookings.length === 0 && (
            <Card>
              <CardContent className="text-center py-8">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
                <p className="text-gray-600">
                  {activeTab === "all" ? "You don't have any bookings yet." : `No ${activeTab} bookings at the moment.`}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
