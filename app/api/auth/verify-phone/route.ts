import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const { otp, token } = await request.json()

    if (!otp || !token) {
      return NextResponse.json({ success: false, message: "OTP and token are required" }, { status: 400 })
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/verify-phone`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        otp: otp,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || "Phone verification failed" },
        { status: response.status },
      )
    }

    return NextResponse.json({
      success: true,
      message: data.message,
      phoneVerified: data.phone_verified,
    })
  } catch (error) {
    console.error("Phone verification error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
