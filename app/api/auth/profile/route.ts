import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/get-userprofile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({}),
    })

    if (!response.ok) {
      return NextResponse.json({ success: false, message: "Failed to fetch profile" }, { status: response.status })
    }

    const userProfile = await response.json()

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
      id: userProfile.user_id,
      email: userProfile.email,
      fullName: userProfile.full_name,
      phone: userProfile.phone,
      role: mapRole(userProfile.role),
      isVerified: userProfile.email_verified && userProfile.phone_verified,
      profileImage: userProfile.profile_image,
      location: userProfile.location,
      bio: userProfile.bio,
      interests: userProfile.interests ? userProfile.interests.split(",") : [],
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error("Profile fetch error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    const updateData = await request.json()

    // Prepare the request body for the backend
    const requestBody: any = {}

    if (updateData.fullName) requestBody.full_name = updateData.fullName
    if (updateData.email) requestBody.email = updateData.email
    if (updateData.phone) requestBody.phone = updateData.phone
    if (updateData.dateOfBirth) requestBody.dob = updateData.dateOfBirth
    if (updateData.location) requestBody.location = updateData.location
    if (updateData.bio) requestBody.bio = updateData.bio
    if (updateData.interests) {
      requestBody.interests = Array.isArray(updateData.interests)
        ? updateData.interests.join(",")
        : updateData.interests
    }
    if (updateData.profileImage) requestBody.profile_image = updateData.profileImage

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/update-userprofile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(requestBody),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || "Profile update failed" },
        { status: response.status },
      )
    }

    return NextResponse.json({
      success: true,
      message: data.message,
      user: data.user,
    })
  } catch (error) {
    console.error("Profile update error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
