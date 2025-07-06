import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const { emailOrPhone } = await request.json()

    if (!emailOrPhone) {
      return NextResponse.json({ success: false, message: "Email or phone is required" }, { status: 400 })
    }

    // Call the actual backend API
    const response = await fetch(`${BASE_URL}/v1/auth/request-passreset`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_or_phone: emailOrPhone,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: data.message || "Password reset request failed" },
        { status: response.status },
      )
    }

    return NextResponse.json({
      success: true,
      message: data.message,
      deliveryMethod: data.delivery_method,
      codeExpiryMinutes: data.code_expiry_minutes,
    })
  } catch (error) {
    console.error("Password reset request error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
