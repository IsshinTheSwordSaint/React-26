import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import handleAddPost from './components/HandleAddPost'
import Posts from './components/Posts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick={() => handleAddPost("Nowy post", "To jest treść nowego posta")}>
        Dodaj post post wyświelta się w konsoli.
      </button>
      <Posts />
    </>
  )
}

export default App
