import { useContext } from "react";
import { NotificationContext } from "./UserContext";

export function NotificationDemo() {
    // Grab state straight from Context
    const { count, setCount } = useContext(NotificationContext);

    return (
        <div className="p-4 border rounded mt-4">
            <h2 className="text-xl font-bold">
                💬 Messages <span className="bg-green-500 text-white px-2 py-1 rounded-full text-sm">{count}</span>
            </h2>

            <div className="flex gap-2 mt-4">
                {/* Increase count */}
                <button 
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                    onClick={() => setCount(count + 1)}
                >
                    + New Message
                </button>

                {/* Clear count */}
                <button 
                    className="bg-gray-500 text-white px-3 py-1 rounded"
                    onClick={() => setCount(0)}
                >
                    Clear All
                </button>
            </div>
        </div>
    );
}