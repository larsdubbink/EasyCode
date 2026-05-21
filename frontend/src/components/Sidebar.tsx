export default function Sidebar() {
    return (
        <main className="min-w-70 h-full flex flex-col justify-center gap-2 bg-zinc-900 border-r border-zinc-800">
            <a href="/" className="flex flex-1 m-5 max-h-10 border-2 border-zinc-800 rounded-xl justify-center gap-2 items-center hover:scale-105 hover:shadow-lg duration-200">
                <img src="/Easy_Code_Logo.png" className="h-8" />
                Learn
            </a>
            <a href="/shop" className="flex flex-1 m-5 max-h-10 border-2 border-zinc-800 rounded-xl justify-center gap-2 items-center hover:scale-105 hover:shadow-lg duration-200">
                <img src="/shop.png" className="h-8" />
                Shop
            </a>
            <a href="/friends" className="flex flex-1 m-5 max-h-10 border-2 border-zinc-800 rounded-xl justify-center gap-2 items-center hover:scale-105 hover:shadow-lg duration-200">
                <img src="/friends.png" className="h-8" />
                Friends
            </a>
            {/* <a href="/plus" className="flex flex-1 m-5 max-h-10 border-2 border-zinc-800 rounded-xl justify-center gap-2 items-center hover:scale-105 hover:shadow-lg duration-200"><b>EasyCode+</b></a> */}
        </main>
    )
}