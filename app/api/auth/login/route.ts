import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password are required" }, { status: 400 })
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_or_phone: email,
        password: password,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ success: false, message: data.message || "Login failed" }, { status: response.status })
    }

    // Get user profile after successful login
    const profileResponse = await fetch(`${BASE_URL}/v1/auth/get-userprofile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${data.token}`,
      },
      body: JSON.stringify({}),
    })

    let userProfile = null
    if (profileResponse.ok) {
      userProfile = await profileResponse.json()
    }

    // Map the role from backend to frontend format
    const mapRole = (roleId: number) => {
      switch (roleId) {
        case 1:
          return "admin"
        case 2:
          return "customer_care"
        case 3:
          return "client"
        case 4:
          return "bnb_owner"
        default:
          return "client"
      }
    }

    const user = {
      id: userProfile?.user_id || "1",
      email: userProfile?.email || email,
      fullName: userProfile?.full_name || "User",
      phone: userProfile?.phone || "",
      role: mapRole(data.role || userProfile?.role || 3),
      isVerified: userProfile?.email_verified && userProfile?.phone_verified,
      profileImage: userProfile?.profile_image,
      location: userProfile?.location,
      bio: userProfile?.bio,
      interests: userProfile?.interests ? userProfile.interests.split(",") : [],
    }

    return NextResponse.json({
      success: true,
      user: user,
      token: data.token,
      refreshToken: data.refresh_token,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
