"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Mail, Phone, MapPin, Edit, Save, Upload, Shield, Bell } from "lucide-react"

// Safely get initials even if the name is missing or empty
const getInitials = (name?: string) =>
  (name ?? "")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

interface UserProfile {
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

interface ProfileScreenProps {
  user: UserProfile
}

export default function ProfileScreen({ user }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    location: user.location || "",
    bio: user.bio || "",
    interests: user.interests?.join(", ") || "",
  })
  const [notifications, setNotifications] = useState({
    bookingUpdates: true,
    messages: true,
    promotions: false,
    emailNotifications: true,
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    try {
      // Update profile via API
      console.log("Updating profile:", formData)
      setIsEditing(false)
      alert("Profile updated successfully!")
    } catch (error) {
      alert("Failed to update profile. Please try again.")
    }
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // In a real app, you would upload this to a server
      const imageUrl = URL.createObjectURL(file)
      console.log("Uploading image:", imageUrl)
    }
  }

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "client":
        return "Client"
      case "provider":
        return "Service Provider"
      case "bnb_owner":
        return "BnB Owner"
      default:
        return role
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div className="relative mx-auto sm:mx-0">
              <Avatar className="w-20 h-20 sm:w-24 sm:h-24">
                <AvatarImage src={user.profileImage || "/placeholder.svg"} />
                <AvatarFallback className="text-base sm:text-lg">{getInitials(user.fullName)}</AvatarFallback>
              </Avatar>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="avatar-upload" />
              <Button
                variant="outline"
                size="sm"
                className="absolute bottom-0 right-0 w-7 h-7 sm:w-8 sm:h-8 p-0 rounded-full bg-white"
                onClick={() => document.getElementById("avatar-upload")?.click()}
              >
                <Upload className="w-3 h-3" />
              </Button>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-3">
                <h2 className="text-xl sm:text-2xl font-bold">{user.fullName ?? "Unnamed"}</h2>
                <div className="flex justify-center sm:justify-start gap-2">
                  <Badge variant="outline" className="text-green-600 border-green-200 text-xs">
                    {user.isVerified ? "Verified" : "Unverified"}
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {getRoleDisplayName(user.role)}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Phone className="w-4 h-4" />
                  <span>{user.phone}</span>
                </div>
                {user.location && (
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                )}
              </div>
            </div>

            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant={isEditing ? "outline" : "default"}
              className={`w-full sm:w-auto ${isEditing ? "" : "bg-purple-600 hover:bg-purple-700"}`}
              size="sm"
            >
              {isEditing ? (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Cancel
                </>
              ) : (
                <>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Profile Details */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base sm:text-lg">Personal Details</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fullName" className="text-sm">
                Full Name
              </Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-sm">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone" className="text-sm">
                Phone
              </Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                disabled={!isEditing}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="location" className="text-sm">
                Location
              </Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                disabled={!isEditing}
                placeholder="City, Country"
                className="mt-1"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="bio" className="text-sm">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => handleInputChange("bio", e.target.value)}
              disabled={!isEditing}
              placeholder="Tell us about yourself..."
              rows={3}
              className="mt-1"
            />
          </div>

          <div>
            <Label htmlFor="interests" className="text-sm">
              Interests (comma-separated)
            </Label>
            <Input
              id="interests"
              value={formData.interests}
              onChange={(e) => handleInputChange("interests", e.target.value)}
              disabled={!isEditing}
              placeholder="Music, Travel, Food..."
              className="mt-1"
            />
          </div>

          {isEditing && (
            <div className="flex flex-col sm:flex-row gap-2">
              <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
            Notification Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <p className="font-medium text-sm sm:text-base">Booking Updates</p>
              <p className="text-xs sm:text-sm text-gray-600">Get notified about booking confirmations and updates</p>
            </div>
            <Switch
              checked={notifications.bookingUpdates}
              onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, bookingUpdates: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <p className="font-medium text-sm sm:text-base">Messages</p>
              <p className="text-xs sm:text-sm text-gray-600">Receive notifications for new messages</p>
            </div>
            <Switch
              checked={notifications.messages}
              onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, messages: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <p className="font-medium text-sm sm:text-base">Promotions</p>
              <p className="text-xs sm:text-sm text-gray-600">Get notified about special offers and promotions</p>
            </div>
            <Switch
              checked={notifications.promotions}
              onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, promotions: checked }))}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <p className="font-medium text-sm sm:text-base">Email Notifications</p>
              <p className="text-xs sm:text-sm text-gray-600">Receive important updates via email</p>
            </div>
            <Switch
              checked={notifications.emailNotifications}
              onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, emailNotifications: checked }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
            Security & Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <p className="font-medium text-sm sm:text-base">Account Verification</p>
              <p className="text-xs sm:text-sm text-gray-600">
                {user.isVerified ? "Your account is verified" : "Verify your account for better security"}
              </p>
            </div>
            <Badge variant={user.isVerified ? "default" : "secondary"} className="text-xs">
              {user.isVerified ? "Verified" : "Unverified"}
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" className="text-sm bg-transparent">
              Change Password
            </Button>
            <Button variant="outline" size="sm" className="text-sm bg-transparent">
              Two-Factor Authentication
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
