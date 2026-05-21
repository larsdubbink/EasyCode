import RegisterBlock from "../components/RegisterBlock";

export default function Register() {
    async function checkLoggedIn() {
        let response = await fetch("http://localhost:3000/me", {
            method: "POST",
            credentials: "include"
        })

        let data = await response.json()

        if (data.loggedIn) {
            window.location.href = "/"
        }
    }

    checkLoggedIn()
    
    return (
        <main className="min-h-screen bg-zinc-900 text-white flex justify-center items-center">
            <RegisterBlock />
        </main>
    );
}