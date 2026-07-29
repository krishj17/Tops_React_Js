
function ProjectCard({project}) {
    const { title, description, tags, link } = project
    return (
        <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm max-w-sm mx-auto mt-4 text-left">
            <h3 className="text-base font-semibold text-gray-900">{title}</h3>
            <p className="text-xs text-gray-600 mt-1">{description}</p>
            {
                tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                        {
                            tags.map((tag, idx) => (
                                <span key={idx} className="px-2 py-0.5 text-[11px] font-medium bg-gray-100 text-gray-600 rounded">
                                    {tag}
                                </span>
                            ))
                        }
                    </div>
                )
            }
            <a href={link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-xs font-semibold text-blue-600 hover:underline">
                View Project →
            </a>
        </div>
    );
}

export default ProjectCard;
