import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function GET(request: NextRequest, { params }: { params: { conversationId: string } }) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    const { conversationId } = params

    // Call the actual backend API to get messages for a conversation
    const response = await fetch(`${BASE_URL}/v1/messages/conversation/${conversationId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      return NextResponse.json({ success: false, message: "Failed to fetch messages" }, { status: response.status })
    }

    const data = await response.json()

    // Transform the data to match our frontend format
    const messages =
      data.messages?.map((msg: any) => ({
        id: msg.message_id,
        senderId: msg.sender_id,
        text: msg.content,
        timestamp: new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isOwn: msg.is_own_message,
      })) || []

    return NextResponse.json({ messages })
  } catch (error) {
    console.error("Messages fetch error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
