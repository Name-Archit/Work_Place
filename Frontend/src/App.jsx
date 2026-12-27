import './App.css'
import './index.css'
import { useState } from 'react';
import Navbar from './components/navbar'
import Hero from './components/hero'
import INITIAL_TASKS from './data/tasks'

function App() {
  const [user, setUser] = useState("Alex");
  const [taskList, setTaskList] = useState(INITIAL_TASKS);
  return (
    <>
      <Navbar user = {user} onLogout = {() => setUser(null)} />
      <Hero tasks = {taskList} user = {user} onOpenAuth = {(mode) => console.log(mode)}/>      
    </>
  )
}

export default App;