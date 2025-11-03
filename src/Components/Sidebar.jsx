import React from 'react'
import ChatListItem from './ChatListItem'

import 'bootstrap-icons/font/bootstrap-icons.css';


export default function Sidebar({ chats, selectedId, onSelect }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header"> <i class="bi bi-whatsapp"></i> WhatsApp</div>
      <div className="chat-list">
        {chats.map(chat => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isSelected={chat.id === selectedId}
            onClick={() => onSelect(chat.id)}
          />
        ))}
      </div>
    </div>
  )
}
