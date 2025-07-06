"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Star, Filter, Heart, MessageCircle, User } from "lucide-react"

interface Provider {
  id: string
  fullName: string
  bio: string
  location: string
  rating: number
  reviewCount: number
  profileImage?: string
  interests: string[]
  isActive: boolean
  distance: number
  hourlyRate: number
}

interface SearchProvidersProps {
  searchLocation: string
}

export default function SearchProviders({ searchLocation }: SearchProvidersProps) {
  const [providers, setProviders] = useState<Provider[]>([])
  const [filteredProviders, setFilteredProviders] = useState<Provider[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilters] = useState({
    availability: "all",
    rating: "all",
    distance: "all",
    priceRange: "all",
  })

  // Mock providers data
  const mockProviders: Provider[] = [
    {
      id: "1",
      fullName: "Sarah Johnson",
      bio: "Professional companion with 3+ years experience. Love music, travel, and good conversations.",
      location: "Roysambu, Nairobi",
      rating: 4.8,
      reviewCount: 24,
      interests: ["Music", "Travel", "Food"],
      isActive: true,
      distance: 2.5,
      hourlyRate: 2500,
    },
    {
      id: "2",
      fullName: "Mike Wilson",
      bio: "Event companion and social guide. Experienced in corporate events and social gatherings.",
      location: "Westlands, Nairobi",
      rating: 4.6,
      reviewCount: 18,
      interests: ["Business", "Sports", "Technology"],
      isActive: true,
      distance: 5.2,
      hourlyRate: 3000,
    },
    {
      id: "3",
      fullName: "Emma Davis",
      bio: "Friendly and outgoing companion. Perfect for dinners, events, and city tours.",
      location: "Karen, Nairobi",
      rating: 4.9,
      reviewCount: 31,
      interests: ["Art", "Culture", "Photography"],
      isActive: false,
      distance: 8.1,
      hourlyRate: 2800,
    },
  ]

  useEffect(() => {
    if (searchLocation) {
      searchProviders()
    }
  }, [searchLocation])

  const searchProviders = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setProviders(mockProviders)
      setFilteredProviders(mockProviders)
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = [...providers]

    if (filters.availability === "active") {
      filtered = filtered.filter((p) => p.isActive)
    }

    if (filters.rating !== "all") {
      const minRating = Number.parseFloat(filters.rating)
      filtered = filtered.filter((p) => p.rating >= minRating)
    }

    if (filters.distance !== "all") {
      const maxDistance = Number.parseFloat(filters.distance)
      filtered = filtered.filter((p) => p.distance <= maxDistance)
    }

    if (filters.priceRange !== "all") {
      const [min, max] = filters.priceRange.split("-").map(Number)
      filtered = filtered.filter((p) => p.hourlyRate >= min && p.hourlyRate <= max)
    }

    setFilteredProviders(filtered)
  }

  useEffect(() => {
    applyFilters()
  }, [filters, providers])

  const handleBookProvider = (providerId: string) => {
    // Navigate to booking screen with selected provider
    console.log("Booking provider:", providerId)
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching for providers in {searchLocation}...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Providers in {searchLocation || "Your Area"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Availability</label>
              <Select
                value={filters.availability}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, availability: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="active">Active Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Rating</label>
              <Select
                value={filters.rating}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, rating: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Ratings</SelectItem>
                  <SelectItem value="4.5">4.5+ Stars</SelectItem>
                  <SelectItem value="4.0">4.0+ Stars</SelectItem>
                  <SelectItem value="3.5">3.5+ Stars</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Distance</label>
              <Select
                value={filters.distance}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, distance: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Distance</SelectItem>
                  <SelectItem value="5">Within 5km</SelectItem>
                  <SelectItem value="10">Within 10km</SelectItem>
                  <SelectItem value="20">Within 20km</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Price Range</label>
              <Select
                value={filters.priceRange}
                onValueChange={(value) => setFilters((prev) => ({ ...prev, priceRange: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Price</SelectItem>
                  <SelectItem value="0-2000">KES 0-2,000</SelectItem>
                  <SelectItem value="2000-3000">KES 2,000-3,000</SelectItem>
                  <SelectItem value="3000-5000">KES 3,000-5,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-gray-600">{filteredProviders.length} providers found</p>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            More Filters
          </Button>
        </div>

        {filteredProviders.map((provider) => (
          <Card key={provider.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={provider.profileImage || "/placeholder.svg"} />
                  <AvatarFallback>
                    {provider.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        {provider.fullName}
                        {provider.isActive && (
                          <Badge variant="outline" className="text-green-600 border-green-200">
                            Active
                          </Badge>
                        )}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {provider.location} • {provider.distance}km away
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          {provider.rating} ({provider.reviewCount} reviews)
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-purple-600">KES {provider.hourlyRate}/hr</p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-3">{provider.bio}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {provider.interests.map((interest) => (
                        <Badge key={interest} variant="secondary" className="text-xs">
                          {interest}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Chat
                      </Button>
                      <Button
                        onClick={() => handleBookProvider(provider.id)}
                        className="bg-purple-600 hover:bg-purple-700"
                        size="sm"
                      >
                        <Heart className="w-4 h-4 mr-1" />
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProviders.length === 0 && !isLoading && (
        <Card>
          <CardContent className="text-center py-8">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No providers found</h3>
            <p className="text-gray-600">Try adjusting your filters or search in a different location.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
