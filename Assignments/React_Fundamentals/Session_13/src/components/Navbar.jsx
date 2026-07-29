import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
    return (
        <nav className="flex justify-between items-center px-6 py-4 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-6">
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">PulseMusic</h1>
                <div className="space-x-4 text-sm font-medium">
                <Link to="/" className="text-gray-600 hover:text-blue-500 dark:text-gray-300">
                    Home
                </Link>
                <Link to="/about" className="text-gray-600 hover:text-blue-500 dark:text-gray-300">
                    About
                </Link>
                </div>
            </div>

            <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-3 py-1.5 text-sm rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:opacity-80 transition"
            >
                {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
        </nav>
    );
}

export default Navbar;