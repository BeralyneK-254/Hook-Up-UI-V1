"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircle, Send, Search, ArrowLeft, Phone, Video, MoreVertical } from "lucide-react"

// Utility to safely get initials from a possibly-undefined string
const getInitials = (name?: string) =>
  (name ?? "")
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .toUpperCase()

interface ChatScreenProps {
  userRole: "client" | "provider" | "bnb_owner"
}

export default function ChatScreen({ userRole }: ChatScreenProps) {
  const [selectedChat, setSelectedChat] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const chats = [
    {
      id: "1",
      name: "Sarah Johnson",
      lastMessage: "Thanks for the great evening! Looking forward to next time.",
      timestamp: "2 min ago",
      unread: 2,
      online: true,
      avatar: "/placeholder-user.jpg",
    },
    {
      id: "2",
      name: "Mike Wilson",
      lastMessage: "The event was fantastic! You were amazing.",
      timestamp: "1 hour ago",
      unread: 0,
      online: false,
      avatar: "/placeholder-user.jpg",
    },
    {
      id: "3",
      name: "Lisa Brown",
      lastMessage: "Can we reschedule for tomorrow?",
      timestamp: "3 hours ago",
      unread: 1,
      online: true,
      avatar: "/placeholder-user.jpg",
    },
  ]

  const messages = [
    {
      id: "1",
      sender: "Sarah Johnson",
      content: "Hi! Looking forward to our dinner tonight.",
      timestamp: "19:30",
      isOwn: false,
    },
    {
      id: "2",
      sender: "You",
      content: "Me too! I'll pick you up at 7 PM as planned.",
      timestamp: "19:32",
      isOwn: true,
    },
    {
      id: "3",
      sender: "Sarah Johnson",
      content: "Perfect! See you then 😊",
      timestamp: "19:33",
      isOwn: false,
    },
    {
      id: "4",
      sender: "You",
      content: "Thanks for the great evening! Looking forward to next time.",
      timestamp: "23:45",
      isOwn: true,
    },
  ]

  const filteredChats = chats.filter((chat) => chat.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const selectedChatData = chats.find((chat) => chat.id === selectedChat)

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage("")
    }
  }

  // Mobile: Show chat list or conversation based on selection
  const showChatList = !selectedChat
  const showConversation = selectedChat

  return (
    <div className="h-[calc(100vh-200px)] flex flex-col">
      {/* Mobile: Chat List View */}
      {showChatList && (
        <div className="flex flex-col h-full">
          {/* Header */}
          <Card className="rounded-b-none border-b-0">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Messages
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 pb-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {filteredChats.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                <MessageCircle className="w-16 h-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations</h3>
                <p className="text-gray-600">Start a conversation with a service provider</p>
              </div>
            ) : (
              <div className="divide-y">
                {filteredChats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedChat(chat.id)}
                    className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={chat.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{getInitials(chat.name)}</AvatarFallback>
                        </Avatar>
                        {chat.online && (
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-gray-900 truncate">{chat.name}</h3>
                          <span className="text-xs text-gray-500 flex-shrink-0">{chat.timestamp}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 truncate flex-1">{chat.lastMessage}</p>
                          {chat.unread > 0 && (
                            <Badge className="ml-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full min-w-[20px] h-5 flex items-center justify-center">
                              {chat.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile: Conversation View */}
      {showConversation && selectedChatData && (
        <div className="flex flex-col h-full">
          {/* Conversation Header */}
          <div className="bg-white border-b p-4 flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setSelectedChat(null)} className="p-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="relative">
              <Avatar className="w-10 h-10">
                <AvatarImage src={selectedChatData.avatar || "/placeholder.svg"} />
                <AvatarFallback>{getInitials(selectedChatData.name)}</AvatarFallback>
              </Avatar>
              {selectedChatData.online && (
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-gray-900 truncate">{selectedChatData.name}</h3>
              <p className="text-xs text-gray-500">{selectedChatData.online ? "Online" : "Last seen 1 hour ago"}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="p-2">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.isOwn
                      ? "bg-purple-600 text-white rounded-br-md"
                      : "bg-white text-gray-900 rounded-bl-md shadow-sm"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${msg.isOwn ? "text-purple-200" : "text-gray-500"}`}>{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="bg-white border-t p-4">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim()}
                className="bg-purple-600 hover:bg-purple-700 px-4"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop: Show placeholder when no chat selected */}
      {!selectedChat && (
        <div className="hidden sm:flex flex-1 items-center justify-center">
          <div className="text-center">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
            <p className="text-gray-600">Choose a chat from the list to start messaging</p>
          </div>
        </div>
      )}
    </div>
  )
}
