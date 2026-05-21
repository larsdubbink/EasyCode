import { useState } from "react"

export default function RegisterBlock() {
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    async function handleRegister() {
        const response = await fetch("http://localhost:3000/register", {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                username,
                password
            })
        })
        
        const data = await response.json()

        console.log(data)

        if (data.success == true) {
            window.location.href = "/login"
        }
    }

    return (
        <div className="bg-zinc-800 h-150 w-110 rounded-lg p-8">
            <h1 className="text-4xl font-bold">Register</h1>

            <h2 className="mt-10 mb-2">Username:</h2>
            <input className="bg-zinc-900 rounded w-full h-8 pl-2" type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} name="" id="" />
            <h2 className="mt-10 mb-2">E-mail:</h2>
            <input className="bg-zinc-900 rounded w-full h-8 pl-2" type="email" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)} name="" id="" />
            <h2 className="mt-10 mb-2">Password:</h2>
            <input className="bg-zinc-900 rounded w-full h-8 pl-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} name="" id="" />

            <button onClick={handleRegister} className="w-full h-8 mt-18 mb-2 bg-easycodecolor bg-easycodecolorhover rounded">Register</button>

            <h3 className="mt-8">Already have an account? Log in <a className="underline text-blue-600 hover:text-blue-800 visited:text-purple-600" href="/login">here</a></h3>
        </div>
    )
}