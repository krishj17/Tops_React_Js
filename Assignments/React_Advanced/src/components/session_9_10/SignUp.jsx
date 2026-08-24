import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { auth } from '../firebase';


export default function SignUp() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    async function handleSubmit(){
        setError('');
        setMessage('');
        try {
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
            setMessage(`User Registered - ${userCredentials.user.email}`);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className="flex items-center justify-center p-4">
            <div className="w-full max-w-xs border p-4 rounded shadow">
                <h2 className="text-xl font-bold mb-4">Sign Up</h2>
                {message && <p className="text-green-500 text-xs mb-2">{message}</p>}
                {error && <p className="text-red-500 text-xs mb-2">{error}</p>}
                    <input 
                        type="email" 
                        placeholder="Email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        className="w-full border p-2 mb-2 rounded text-sm" 
                        required 
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        className="w-full border p-2 mb-4 rounded text-sm" 
                        required 
                    />
                    <button className="w-full bg-blue-500 text-white p-2 rounded text-sm font-semibold"
                        onClick={()=> handleSubmit()}
                    >
                        Register
                    </button>
            </div>
        </div>
    );
}
