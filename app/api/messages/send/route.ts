import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    const { conversationId, content, recipientId } = await request.json()

    // Call the actual backend API to send a message
    const response = await fetch(`${BASE_URL}/v1/messages/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        conversation_id: conversationId,
        recipient_id: recipientId,
        content: content,
        message_type: "text",
      }),
    })

    if (!response.ok) {
      return NextResponse.json({ success: false, message: "Failed to send message" }, { status: response.status })
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      message: data.message,
      messageId: data.message_id,
    })
  } catch (error) {
    console.error("Send message error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
