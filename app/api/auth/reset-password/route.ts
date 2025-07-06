import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const { emailOrPhone, resetCode, newPassword } = await request.json()

    if (!emailOrPhone || !resetCode || !newPassword) {
      return NextResponse.json({ success: false, message: "All fields are required" }, { status: 400 })
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/reset-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_or_phone: emailOrPhone,
        reset_code: resetCode,
        new_password: newPassword,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || "Password reset failed" },
        { status: response.status },
      )
    }

    return NextResponse.json({
      success: true,
      message: data.message,
    })
  } catch (error) {
    console.error("Password reset error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
