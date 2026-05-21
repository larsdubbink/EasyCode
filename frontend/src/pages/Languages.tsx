import { useState } from "react"
import LanguageBlock from "../components/LanguageBlock"

type Language = {
    id: number;
    name: string;
    image: string;
}

export default function Languages() {
    async function checkLoggedIn() {
        let response = await fetch("http://localhost:3000/me", {
            method: "POST",
            credentials: "include"
        })

        let data = await response.json()

        if (!data.loggedIn) {
            window.location.href = "/welcome"
        }
    }

    checkLoggedIn()
    
    const [languages, setLanguages] = useState<Language[]>([]);
    async function getLanguages() {
        const response = await fetch("http://localhost:3000/languages")

        const data = await response.json()

        setLanguages(data)
    }

    getLanguages()

    return (
        
        <main className="flex flex-wrap justify-center min-h-screen bg-zinc-900 text-white">
            {languages.map((lang) => (
                <LanguageBlock id={lang.id} name={lang.name} image={lang.image} />
            ))}
        </main>
    )
}