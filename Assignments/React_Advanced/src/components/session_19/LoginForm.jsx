import { useState } from "react";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleSubmit = () => {
        setIsLoggedIn(true);
        setEmail("");
        setPassword("");
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-gray-50 rounded">
        {
            isLoggedIn && <div className="text-green-500">Login Successful</div>
        }
        <h2 className="text-xl font-bold mb-4">Login</h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm mb-1">Email</label>
                    <input type="email" value={email} className="w-full border p-2 rounded bg-white" required
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Password</label>
                    <input type="password" value={password} className="w-full border p-2 rounded bg-white" required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    </div>
                <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-medium"
                    onClick={handleSubmit}
                >
                    Sign In
                </button>
            </div>
        </div>
    );
}
