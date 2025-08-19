import { useState } from 'react'
import avatar from './assets/3x4_photo.jpg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
      <img 
        src={avatar}
        alt="avatar" 
        className="avatar" 
      />
      <h1>Phạm Danh Hưởng</h1>
      <p>MSSV: 22110344</p>
    </div>
    </>
  )
}

export default App
