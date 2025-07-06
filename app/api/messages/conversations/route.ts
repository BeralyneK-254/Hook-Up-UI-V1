import { type NextRequest, NextResponse } from "next/server"

const BASE_URL = "https://hk-userservice.devsinkenya.com"

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")
    const token = authHeader?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ success: false, message: "No token provided" }, { status: 401 })
    }

    // Call the actual backend API to get conversations
    const response = await fetch(`${BASE_URL}/v1/messages/conversations`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { success: false, message: "Failed to fetch conversations" },
        { status: response.status },
      )
    }

    const data = await response.json()

    // Transform the data to match our frontend format
    const conversations =
      data.conversations?.map((conv: any) => ({
        id: conv.conversation_id,
        name: conv.participant_name,
        lastMessage: conv.last_message?.content || "",
        timestamp: conv.last_message?.created_at || conv.updated_at,
        unread: conv.unread_count || 0,
        online: conv.participant_online || false,
        avatar: conv.participant_avatar || "/placeholder.svg",
        participantId: conv.participant_id,
      })) || []

    return NextResponse.json({ conversations })
  } catch (error) {
    console.error("Conversations fetch error:", error)
    return NextResponse.json({ success: false, message: "Network error. Please try again." }, { status: 500 })
  }
}
