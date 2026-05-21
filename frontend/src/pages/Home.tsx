import NavbarStart from "../components/NavbarStart";

export default function Home() {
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
        <main className="min-h-screen bg-zinc-900 text-white">
            <NavbarStart />

            <section className="max-w-6xl mx-auto px-6 py-20">
                <h1 className="text-6xl font-bold mb-6">
                    Learn languages naturally.
                </h1>

                <p className="text-zinc-400 text-xl max-w-2xl">
                    Practice daily lessons and earn XP.
                </p>
            </section>
        </main>
    );
}