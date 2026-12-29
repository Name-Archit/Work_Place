import Tasklist from "./TaskList";

function hero({user,
  tasks,
  onOpenAuth,
  onStart,
  onEnd,
  onRollback,
  onDelete, }) {    
  return (
    <section className = "min-h-[calc(100vh-65px)] w-full flex flex-col items-center justify-center bg-white text-black">
      <h1 className = "text-3xl font-bold mb-6">{user ? `Welcome back ${user}` : `Please sign in or Register to use the service` }</h1>

      {user ? (<Tasklist tasks={tasks} onStart = {onStart} onEnd={onEnd} onRollback={onRollback} onDelete={onDelete}/>) : (
        <div className="flex gap-6 text-gray-700 font-medium">
          <button className = "text-white" onClick = {() => onOpenAuth('login')}>LOGIN</button>
          <button className = "text-white border-white" onClick = {() => onOpenAuth('register')}>REGISTER</button>
        </div>
      )}
    </section>
  );
}

export default hero;  