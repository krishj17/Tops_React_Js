function SocialLinks({ socialLinks, theme }) {
    const { lightTheme, setTheme } = theme;

    return (
        <div className={`p-5 rounded-xl border border-gray-200 shadow-sm max-w-sm mx-auto mt-4 transition-colors ${
            lightTheme ? "bg-slate-50 text-gray-900" : "bg-gray-900 text-white"}`}
        >
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-200/40">
                <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
                    Social Links
                </span>
                <button
                    className={`px-2.5 py-1 text-xs font-medium rounded border transition ${
                        lightTheme
                            ? "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
                            : "bg-gray-800 border-gray-700 text-gray-200 hover:bg-gray-700"
                    }`}
                    onClick={() => setTheme(!lightTheme)}
                >
                    Theme: {lightTheme ? "Light" : "Dark"}
                </button>
            </div>

            <div className="flex flex-col gap-2">
                {socialLinks.map((link, idx) => (
                    <a key={idx} href={link.link}
                        className={`flex justify-between items-center px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                            lightTheme ? "bg-white border border-gray-200 text-blue-600 hover:bg-gray-50"
                                : "bg-gray-800 border border-gray-700 text-blue-400 hover:bg-gray-750"
                        }`}
                    >
                        <span>{link.name}</span>
                        <span className="text-xs opacity-60">↗</span>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default SocialLinks;
