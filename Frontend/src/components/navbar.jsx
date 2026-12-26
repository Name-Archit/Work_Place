function Navbar() {
    return (
        <nav className="h-16 w-full bg-gray-200 px-6 flex justify-between items-center shadow-md">
            
            <div className="font-bold text-3xl text-gray-800">
                WORK_MANAGER
            </div>
            
            <div className="flex gap-6 text-gray-700 font-medium hover:cursor-pointer">
                <button>LOGIN</button>
                <button>REGISTER</button>
            </div>
        </nav>
    );
}

export default Navbar;