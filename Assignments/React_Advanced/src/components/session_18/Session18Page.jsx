

export default function Session18Page() {
    const FIREBASE_API_KEY = import.meta.env.VITE_FIREBASE_API_KEY;
    const isDev = import.meta.env.MODE === 'development';

    return (
        <div className={`m-2 ${isDev ? 'bg-blue-100' : 'bg-green-100'}`}>
            <h1 className="text-4xl">Session 18</h1>

            <div className="border-2 border-blue-500 p-2 m-1">
                <h2 className="text-2xl">Secret key</h2>
                <p>{FIREBASE_API_KEY}</p>
            </div>

        </div>
    )
}

// .env files should never be exposed to the internet as they contain the sensitive api keys and encryption hashs for our app.