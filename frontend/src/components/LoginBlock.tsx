import { useState } from "react"

export default function LoginBlock() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const response = await fetch("http://localhost:3000/login", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        })

        const data = await response.json()

        console.log(data)

        if (data.success) {
            window.location.href = "/"
        }

    }

    return (
        <form onSubmit={handleLogin} className="bg-zinc-800 h-150 w-110 rounded-lg p-8">
            <h1 className="text-4xl font-bold">Login</h1>

            <h2 className="mt-18 mb-2">Username:</h2>
            <input className="bg-zinc-900 rounded w-full h-8 pl-2" type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} name="" id="" />
            <h2 className="mt-18 mb-2">Password:</h2>
            <input className="bg-zinc-900 rounded w-full h-8 pl-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} name="" id="" />

            <button type="submit" className="w-full h-8 mt-25 mb-2 bg-easycodecolor bg-easycodecolorhover rounded">Log in</button>

            <h3 className="mt-10">Don't have an account? Sign up <a className="underline text-blue-600 hover:text-blue-800 visited:text-purple-600" href="/register">here</a></h3>
        </form>
    )
}