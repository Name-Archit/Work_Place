import './App.css'
import './index.css'
import { useState } from 'react';
import Navbar from './components/navbar'
import Hero from './components/hero'

function App() {
  const [user, setUser] = useState(null);
  return (
    <>
      <Navbar user = {user} onLogout = {() => setUser(null)} />
      <Hero user = {user} onOpenAuth = {(mode) => console.log(mode)}/>
    </>
  )
}

export default App;