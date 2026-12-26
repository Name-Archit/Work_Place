import Tasklist from "./Tasklist";

function Hero({ user, onOpenAuth }) {    
  return (
    <section className = "min-h-[calc(100vh-65px)] flex flex-col items-center justify-center px-4 bg-black text-white">
      <h1 className = "text-3xl font-bold mb-6">{user ? `Welcome back ${user.name}` : `Please sign in or Register to use the service` }</h1>

      {user ? (<Tasklist/>) : (
        <div className="flex gap-6 text-gray-700 font-medium">
          <button className = "text-white" onClick = {() => onOpenAuth('login')}>LOGIN</button>
          <button className = "text-white border-white" onClick = {() => onOpenAuth('register')}>REGISTER</button>
        </div>
      )}
    </section>
  );
}

export default Hero;