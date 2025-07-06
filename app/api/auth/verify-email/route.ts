import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const { email, code, token } = await request.json()

    if (!code || !token) {
      return NextResponse.json({ success: false, message: "Verification code and token are required" }, { status: 400 })
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/verify-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        code: code,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || "Email verification failed" },
        { status: response.status },
      )
    }

    // Get updated user profile after verification
    const profileResponse = await fetch(`${BASE_URL}/v1/auth/get-userprofile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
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
      role: mapRole(userProfile?.role || 3),
      isVerified: userProfile?.email_verified && userProfile?.phone_verified,
      profileImage: userProfile?.profile_image,
      location: userProfile?.location,
      bio: userProfile?.bio,
      interests: userProfile?.interests ? userProfile.interests.split(",") : [],
    }

    return NextResponse.json({
      success: true,
      user: user,
      token: token,
      message: "Email verified successfully",
    })
  } catch (error) {
    console.error("Email verification error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
