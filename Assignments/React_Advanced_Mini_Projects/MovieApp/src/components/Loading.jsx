export default function Loading({ message = "Loading..." }) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-950/80 backdrop-blur-sm">
            <div className="relative flex items-center justify-center">
                {/* Outer glowing pulsing ring */}
                <div className="absolute h-16 w-16 animate-ping rounded-full bg-red-600/20 opacity-75"></div>

                {/* Main rotating track */}
                <div className="h-14 w-14 rounded-full border-4 border-gray-800"></div>

                {/* Fast spinning red highlight arc */}
                <div className="absolute h-14 w-14 animate-spin rounded-full border-4 border-t-red-600 border-r-transparent border-b-transparent border-l-transparent"></div>
            </div>

            {/* Dynamic tracking status text */}
            <p className="mt-4 text-sm font-semibold tracking-widest text-gray-400 uppercase animate-pulse">
                {message}
            </p>
        </div>
    );
}
