type LanguageBlockProps = {
    id: number;
    name: string;
    image: string
}

export default function LanguageBlock({
    id,
    name,
    image
}: LanguageBlockProps) {

    async function addLanguage(language_id: number) {
        const response = await fetch("http://localhost:3000/addlanguage", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({ language_id })
        })

        const data = await response.json()

        console.log(data)

        window.location.href = "/"
    }

    return (
        <main className="flex flex-col items-center justify-around m-10 h-90 w-60 border border-zinc-700 rounded-xl">
            <img className="h-50 w-45" src={image} />
            <h1><b>{name}</b></h1>
            <button onClick={() => addLanguage(id)} className="bg-easycodecolor bg-easycodecolorhover rounded p-3 duration-200">
                <b>+ Add Language</b>
            </button>
        </main>
    )
}