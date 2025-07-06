import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const userData = await request.json()

    // Validate required fields
    if (
      !userData.fullName ||
      !userData.email ||
      !userData.phone ||
      !userData.password ||
      !userData.dateOfBirth ||
      !userData.businessLicense
    ) {
      return NextResponse.json({ success: false, message: "All required fields must be provided" }, { status: 400 })
    }

    // Prepare the request body for the backend
    const requestBody = {
      full_name: userData.fullName,
      email: userData.email,
      phone: userData.phone,
      password: userData.password,
      dob: userData.dateOfBirth,
      business_license: userData.businessLicense,
      location: userData.location || "",
      bio: userData.bio || "",
      interests: Array.isArray(userData.interests) ? userData.interests.join(",") : userData.interests || "",
      admin_notes: "BnB Owner registration via mobile app",
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/register-bnbowner`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || "BnB owner registration failed" },
        { status: response.status },
      )
    }

    return NextResponse.json({
      success: true,
      message:
        "BnB owner registration successful. Registration fee of 200 KES will be processed. Please verify your email and phone.",
      userId: data.user_id,
      role: data.role,
    })
  } catch (error) {
    console.error("BnB owner registration error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
