"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Heart, Users, Building } from "lucide-react"

interface User {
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

interface AuthScreenProps {
  onLogin: (user: User) => void
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [userRole, setUserRole] = useState<"client" | "provider" | "bnb_owner">("client")
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
    dateOfBirth: "",
    location: "",
    bio: "",
    interests: "",
    businessLicense: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showVerification, setShowVerification] = useState(false)
  const [verificationCode, setVerificationCode] = useState("")

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleLogin = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        localStorage.setItem("hookup_token", data.token)
        onLogin(data.user)
      } else {
        alert("Login failed. Please check your credentials.")
      }
    } catch (error) {
      alert("Login error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async () => {
    setIsLoading(true)
    try {
      const endpoint = userRole === "bnb_owner" ? "/api/auth/register-bnbowner" : "/api/auth/register"
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          role: userRole,
          interests: formData.interests.split(",").map((i) => i.trim()),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Store user ID for verification
        localStorage.setItem("temp_user_id", data.userId)
        setShowVerification(true)

        // Auto-send email verification if we have a token
        if (data.token) {
          localStorage.setItem("temp_token", data.token)
          await fetch("/api/auth/send-email-verification", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${data.token}`,
            },
          })
        }
      } else {
        alert(data.message || "Registration failed. Please try again.")
      }
    } catch (error) {
      alert("Registration error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerification = async () => {
    setIsLoading(true)
    try {
      const token = localStorage.getItem("temp_token")
      const response = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          code: verificationCode,
          token: token,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.removeItem("temp_user_id")
        localStorage.removeItem("temp_token")
        localStorage.setItem("hookup_token", data.token)
        onLogin(data.user)
      } else {
        alert(data.message || "Verification failed. Please check your code.")
      }
    } catch (error) {
      alert("Verification error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (showVerification) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-purple-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Verify Your Email</CardTitle>
            <p className="text-gray-600">Enter the verification code sent to {formData.email}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="code">Verification Code</Label>
              <Input
                id="code"
                type="text"
                placeholder="Enter 6-digit code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                maxLength={6}
              />
            </div>
            <Button
              onClick={handleVerification}
              className="w-full bg-purple-600 hover:bg-purple-700"
              disabled={isLoading || verificationCode.length !== 6}
            >
              {isLoading ? "Verifying..." : "Verify Email"}
            </Button>
            <Button variant="ghost" onClick={() => setShowVerification(false)} className="w-full">
              Back to Registration
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-purple-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">HookUp System</CardTitle>
          <p className="text-gray-600">Connect, Book, Experience</p>
        </CardHeader>
        <CardContent>
          <Tabs value={isLogin ? "login" : "register"} onValueChange={(value) => setIsLogin(value === "login")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <div>
                <Label htmlFor="email">Email or Phone</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email or phone"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                />
              </div>
              <Button onClick={handleLogin} className="w-full bg-purple-600 hover:bg-purple-700" disabled={isLoading}>
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </TabsContent>

            <TabsContent value="register" className="space-y-4">
              <div>
                <Label htmlFor="role">I am a...</Label>
                <Select
                  value={userRole}
                  onValueChange={(value: "client" | "provider" | "bnb_owner") => setUserRole(value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="client">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Client (Customer)
                      </div>
                    </SelectItem>
                    <SelectItem value="provider">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4" />
                        Service Provider
                      </div>
                    </SelectItem>
                    <SelectItem value="bnb_owner">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        BnB Owner
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    placeholder="+254..."
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="Nairobi, Kenya"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself..."
                  value={formData.bio}
                  onChange={(e) => handleInputChange("bio", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="interests">Interests (comma-separated)</Label>
                <Input
                  id="interests"
                  placeholder="Music, Travel, Food..."
                  value={formData.interests}
                  onChange={(e) => handleInputChange("interests", e.target.value)}
                />
              </div>

              {userRole === "bnb_owner" && (
                <>
                  <div>
                    <Label htmlFor="businessLicense">Business License</Label>
                    <Input
                      id="businessLicense"
                      placeholder="License number"
                      value={formData.businessLicense}
                      onChange={(e) => handleInputChange("businessLicense", e.target.value)}
                    />
                  </div>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Registration Fee:</strong> 200 KES will be charged upon successful registration.
                    </p>
                  </div>
                </>
              )}

              <Button
                onClick={handleRegister}
                className="w-full bg-purple-600 hover:bg-purple-700"
                disabled={isLoading}
              >
                {isLoading ? "Registering..." : "Register"}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
