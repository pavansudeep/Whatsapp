import React, { useState } from 'react'

export default function ChatWindow({ chat, onSend }) {
  const [text, setText] = useState('')

  if (!chat) {
    return <div className="chat-window">Select a chat to start messaging</div>
  }

  const handleSend = () => {
    if (text.trim() === '') return
    const message = {
      from: 'Me',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    onSend(chat.id, message)
    setText('')
  }

  return (
    <div className="chat-window">
      <div className="chat-header">{chat.name}</div>

      <div className="messages">
        {chat.messages.map((m, index) => (
          <div key={index} className={`message ${m.from === 'Me' ? 'me' : 'them'}`}>
            <div className="message-text">{m.text}</div>
            <div className="message-time">{m.timestamp}</div>
          </div>
        ))}
      </div>

      <div className="composer">
        <input
          type="text"
          placeholder="Type a message"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  )
}
