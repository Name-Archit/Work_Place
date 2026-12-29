import './App.css'
import './index.css'
import { useState } from 'react';
import Navbar from './components/navbar'
import Hero from './components/hero'
import INITIAL_TASKS from './data/tasks'

function App() {
  const [user, setUser] = useState("Alex");
  const [taskList, setTaskList] = useState(INITIAL_TASKS);

  const updateStatus = (id, nextStatus) => {
    setTaskList((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: nextStatus } : task))
    );
  };

  const handleStart = (id) => {
  setTaskList((prev) =>
    prev.map((t) => (t.id === id ? { ...t, status: "in-progress" } : t))
  );
};
  const handleEnd = (id) => {
  setTaskList((prev) =>
    prev.map((t) => (t.id === id ? { ...t, status: "done" } : t))
  );
};

  const handleRollback = (id) => {
    setTaskList((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        if (task.status === "done") return { ...task, status: "in-progress" };
        if (task.status === "in-progress") return { ...task, status: "todo" };
        return task;
      })
    );
  };

  const handleDelete = (id) => {
    setTaskList((prev) => prev.filter((task) => task.id !== id));
  };
  
  return (
    <>
      <Navbar user = {user} onLogout = {() => setUser(null)} />
      <Hero
        tasks={taskList}
        user={user}
        onOpenAuth={(mode) => console.log(mode)}
        onStart={handleStart}
        onEnd={handleEnd}
        onRollback={handleRollback}
        onDelete={handleDelete}
      />
    </>
  )
}

export default App;