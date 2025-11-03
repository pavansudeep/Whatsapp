import React from 'react'

export default function ChatListItem({ chat, isSelected, onClick }) {
  const lastMsg = chat.messages[chat.messages.length - 1]

  return (
    <div
      className={`chat-item ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <img src={chat.avatar} alt={chat.name} className="avatar" />
      <div className="chat-info">
        <div className="chat-name">{chat.name}</div>
        <div className="chat-last">{lastMsg?.text}</div>
      </div>
    </div>
  )
}
