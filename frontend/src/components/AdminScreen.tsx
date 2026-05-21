import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";


export default function AdminScreen() {
    const [userData, setUserData] = useState({})
    const [userCount, setUserCount] = useState(Number)
    const [premiumUserCount, setPremiumUserCount] = useState(Number)

    async function loadAdminData() {
        const response = await fetch("http://localhost:3000/admin/stats", {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            }
        })

        const data = await response.json()

        return data
    }

    useEffect(() => {
        async function getData() {
            const data = await loadAdminData()
            setUserData(data)
            setUserCount(data.total_users)
            setPremiumUserCount(data.total_premium_users)
        }

        getData()
    }, [])

    return (
        <main className="h-full w-full flex justify-evenly pt-10">
            <div className="mx-10 p-5 h-80 w-120 border border-zinc-800 rounded-2xl">
                <h1 className="text-xl">Current Users: { userCount === null ? "Loading..." : userCount }</h1>
            </div>
            <div className="mx-10 p-5 h-80 w-120 border border-zinc-800 rounded-2xl">
                <h1 className="text-xl">Current Premium Users: { premiumUserCount === null ? "Loading..." : premiumUserCount }</h1>
            </div>
        </main>
    )
}