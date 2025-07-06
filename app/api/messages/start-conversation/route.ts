import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    const { participantId, initialMessage } = await request.json()

    // Call the actual backend API to start a new conversation
    const response = await fetch(`${BASE_URL}/v1/messages/start-conversation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        participant_id: participantId,
        initial_message: initialMessage,
      }),
    })

    if (!response.ok) {
      return NextResponse.json({ success: false, message: "Failed to start conversation" }, { status: response.status })
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      conversationId: data.conversation_id,
      message: data.message,
    })
  } catch (error) {
    console.error("Start conversation error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
