import LearnScreen from "../components/LearnScreen"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

export default function Main() {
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

    return (
        <main className="min-h-screen max-h-screen flex flex-fill flex-col bg-zinc-900 text-white overflow-hidden">
            <Navbar />
            <main className="flex">
                <div className="h-screen">
                    <Sidebar />
                </div>
                <div className="overflow-y-scroll pb-25 h-screen w-full no-scrollbar">
                    <LearnScreen />
                </div>
            </main>
        </main>
    )
}