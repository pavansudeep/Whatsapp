import React, { useState, useEffect } from 'react'
import Sidebar from './Components/Sidebar'
import ChatWindow from './Components/ChatWindow'
import chatsData from './data/chats.json'

export default function App() {
  const [chats, setChats] = useState([])
  const [selectedId, setSelectedId] = useState(null)

  // Load mock JSON data once
  useEffect(() => {
    setChats(chatsData)
    setSelectedId(chatsData[0]?.id || null)
  }, [])

  const selectedChat = chats.find(c => c.id === selectedId)

  // Add a new message to the selected chat
  const handleSend = (chatId, newMessage) => {
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === chatId
          ? { ...chat, messages: [...chat.messages, newMessage] }
          : chat
      )
    )
  }

  return (
    <div className="app">
      <Sidebar
        chats={chats}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <ChatWindow chat={selectedChat} onSend={handleSend} />
    </div>
  )
}
