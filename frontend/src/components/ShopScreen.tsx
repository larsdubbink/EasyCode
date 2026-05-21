export default function ShopScreen() {
    return (
        <main className="flex flex-col items-center w-full">
            <div className="flex flex-col items-center w-full h-full">
                <div className="bg-easycodegradient flex flex-col justify-between mt-10 p-5 h-80 w-160 rounded-2xl shadow-xl">
                    <h1 className="text-3xl select-none">Try <b>EasyCode+</b> now!</h1>
                    <h2 className="text-lg mt-4 select-none">Including benefits like: <br />
                    <b>No ads</b><br />
                    <b>Unlimited hearts</b><br />
                    And many <b>more!</b></h2>
                    <button className="bg-white text-black w-full h-8 rounded-lg hover:scale-103 hover:shadow-lg duration-200"><b>Subscribe now!</b></button>
                </div>

                <div className="mt-10 w-160 h-60 flex flex-col border border-zinc-800 rounded-xl">
                    <div className="flex p-5 border-b border-zinc-800 w-full h-30 select-none">
                        <div className="w-3/4 h-full">
                            <h1 className="text-lg"><b>Streak Freeze</b></h1>
                            <h2>Missed a day? Keep your streak going<br /> with a <b>Streak Freeze!</b></h2>
                        </div>
                        <div className="flex items-center justify-center">
                            <button className="flex items-center justify-evenly border border-zinc-800 w-40 h-10 rounded-xl hover:scale-103 hover:shadow-lg duration-200">
                                <img className="h-6" src="/gem.png" />
                                <h2><b>200</b></h2>
                            </button>
                        </div>
                    </div>
                    <div className="flex p-5 border-b border-zinc-800 w-full h-30 select-none">
                        <div className="w-3/4 h-full">
                            <h1 className="text-lg"><b>XP Potion</b></h1>
                            <h2>Need a little boost? Get XP faster<br /> with an <b>XP Potion!</b></h2>
                        </div>
                        <div className="flex items-center justify-center">
                            <button className="flex items-center justify-evenly border border-zinc-800 w-40 h-10 rounded-xl hover:scale-103 hover:shadow-lg duration-200">
                                <img className="h-6" src="/gem.png" />
                                <h2><b>150</b></h2>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-10 w-160 h-80 flex border border-zinc-800 rounded-xl">
                    <div className="flex flex-col justify-evenly items-center h-full w-1/3 border-r border-zinc-800">
                        <img className="h-3/5" src="/small_gem_pack.png" />
                        <h1><b>Small Gem Pack</b></h1>
                        <h2>50 Gems</h2>
                        <button className="flex items-center justify-evenly border border-zinc-800 w-40 h-10 rounded-xl hover:scale-103 hover:shadow-lg duration-200">$0,99</button>
                    </div>
                    <div className="flex flex-col justify-evenly items-center h-full w-1/3">
                        <img className="h-3/5" src="/medium_gem_pack.png" />
                        <h1><b>Medium Gem Pack</b></h1>
                        <h2>150 Gems</h2>
                        <button className="flex items-center justify-evenly border border-zinc-800 w-40 h-10 rounded-xl hover:scale-103 hover:shadow-lg duration-200">$1,99</button>
                    </div>
                    <div className="flex flex-col justify-evenly items-center h-full w-1/3 border-l border-zinc-800">
                        <img className="h-3/5" src="/large_gem_pack.png" />
                        <h1><b>Large Gem Pack</b></h1>
                        <h2>500 Gems</h2>
                        <button className="flex items-center justify-evenly border border-zinc-800 w-40 h-10 rounded-xl hover:scale-103 hover:shadow-lg duration-200">$5,99</button>
                    </div>
                </div>
            </div>
        </main>
    )
}