export default function FriendsScreen() {
    return (
        <main className="h-full w-full flex flex-col items-center pt-10">
            <div className="flex items-center justify-around h-10 w-7/10">
                <h1>Search for your friends:</h1>
                <input className="pl-4 border border-zinc-800 h-full w-3/4 rounded-xl" placeholder="Search" type="text" />
            </div>
            <div className="w-full overflow-y-scroll no-scrollbar">
                <div className="w-full px-40 pt-20">
                    <h1 className="text-xl"><b>Your friends:</b></h1>
                </div>
            </div>
        </main>
    )
}