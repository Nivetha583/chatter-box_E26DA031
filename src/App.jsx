import { useState } from 'react'
import './App.css'

function App() {
  const [msg, setMsg] = useState('')
  const [chats, setChats] = useState([
    { id: 1, text: 'Hey Vicky! ChatterBox ready ah?', me: false },
    { id: 2, text: 'Ready da, unique ah design panniten', me: true },
  ])

  const send = () => {
    if (!msg.trim()) return
    setChats([...chats, { id: Date.now(), text: msg, me: true }])
    setMsg('')
  }

  return (
    <div className="bg">
      <div className="phone">
        <div className="header">
          <div className="avatar">V</div>
          <div>
            <h3>ChatterBox</h3>
            <p><span className="dot"></span> Online now</p>
          </div>
          <div className="badge">PRO</div>
        </div>

        <div className="chat-area">
          {chats.map(c => (
            <div key={c.id} className={c.me ? 'bubble me' : 'bubble other'}>
              {c.text}
            </div>
          ))}
        </div>

        <div className="input-box">
          <input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
            placeholder="Type something cool..."
          />
          <button onClick={send}>➤</button>
        </div>
      </div>
    </div>
  )
}
export default App