import { useEffect, useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"

type UserLanguage = {
    id: number;
    name: string;
    image: string;
}

export default function Navbar() {

    const location = useLocation()
    const navigate = useNavigate()

    const [userLanguages, setUserLanguages] = useState<UserLanguage[]>([])

    useEffect(() => {
        getUserLanguages()
    }, [location.pathname])

    async function getUserLanguages() {
        const response = await fetch("http://localhost:3000/getuserlanguages", {
            credentials: "include"
        })

        const data = await response.json()

        setUserLanguages(data)
    }

    async function handleLogout() {
        const response = await fetch("http://localhost:3000/logout", {
            method: "POST",
            credentials: "include"
        })

        const data = await response.json()

        console.log(data)

        window.location.href = "/login"
    }
    
    return (
        <nav className="h-min w-full border-b border-zinc-800">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                
                <a href="/">
                    <h1 className="select-none text-2xl font-bold flex justify-evenly items-center">
                        <img className="select-none h-12 px-3" src="/Easy_Code_Logo.png" alt="" />
                        EasyCode
                    </h1>
                </a>

                <div className="flex items-center gap-16">
                    <div className="select-none flex gap-2 hover:bg-zinc-700 duration-200 p-2 rounded-xl">
                        <img className="h-7" src="/red-heart.png" />
                        <h2 className="text-xl"><b>5</b></h2>
                    </div>
                    <div className="select-none flex gap-2 hover:bg-zinc-700 duration-200 p-2 rounded-xl">
                        <img className="h-7" src="/flame-icon.png" />
                        <h2 className="text-xl"><b>0</b></h2>
                    </div>
                    <div className="select-none flex gap-2 hover:bg-zinc-700 duration-200 p-2 rounded-xl">
                        <img className="h-7" src="/gem.png" />
                        <h2 className="text-xl"><b>0</b></h2>
                    </div>
                    <div className="relative inline-block group">
                        <button className="select-none flex gap-2 hover:bg-zinc-700 duration-200 p-2 rounded-xl">
                            <img className="h-7" src="/language-imgs/python.png" />
                            <h2>&#x25BC;</h2>
                        </button>

                        <div className="absolute w-56 bg-zinc-800 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition p-2">
                            {userLanguages.map((lang) => (
                                <div
                                key={lang.name}
                                className="flex items-center gap-2 p-2 rounded-xl hover:bg-zinc-700 select-none"
                                >
                                    <img className="h-6" src={lang.image} />
                                    <h2>{lang.name}</h2>
                                </div>
                            ))}
                            <div className="flex items-center gap-2 p-2 rounded-xl hover:bg-zinc-700 select-none">
                                <button onClick={() => navigate("/languages")} className="w-full text-left p-2 hover:bg-zinc-700 rounded-xl">
                                    <b>+ Add Language</b>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                

                <div className="flex items-center gap-6">
                    <div className="relative inline-block group bg-zinc-900">
                        <button className="px-4 py-2 rounded-lg hover:bg-zinc-900">
                            <b>Account</b>
                        </button>

                        <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                            <a href="/account" className="block px-4 py-2 hover:bg-zinc-700 rounded-xl">
                            My Account
                            </a>

                            <a href="/settings" className="block px-4 py-2 hover:bg-zinc-700 rounded-xl">
                            Settings
                            </a>

                            <button onClick={handleLogout} className="w-full text-left block px-4 py-2 hover:bg-zinc-700 text-red-500 rounded-xl">
                            Logout
                            </button>
                        </div>
                        </div>
                </div>

            </div>
        </nav>
    )
}