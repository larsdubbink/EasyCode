export default function NavbarStart() {
    return (
        <nav className="w-full border-b border-zinc-800">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                
                <a href="/">
                    <h1 className="select-none text-2xl font-bold flex justify-evenly items-center">
                        <img className="select-none h-12 px-3" src="/Easy_Code_Logo.png" alt="" />
                        EasyCode
                    </h1>
                </a>
                

                <div className="flex items-center gap-6">
                    <a href="/login" className="bg-easycodecolor bg-easycodecolorhover px-4 py-2 rounded-xl font-medium transition">
                        Login
                    </a>
                </div>

            </div>
        </nav>
    )
}