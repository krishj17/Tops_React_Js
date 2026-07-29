import { useContext, useState } from "react";
import ProfileCard from "../components/ProfileCard";
import SocialLinks from "../components/SocialLinks";
import ProjectCard from "../components/ProjectCard";
import { ProjectContext, SocialLinkContext } from "../Contexts";

function Home() {
    const socialLinks = useContext(SocialLinkContext);
    const projects = useContext(ProjectContext);
    const [lightTheme, setTheme] = useState(true);

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-md mx-auto space-y-4">
                <ProfileCard />
                <SocialLinks socialLinks={socialLinks} theme={{ lightTheme, setTheme }} />
                {
                    projects.map((project, idx)=>(
                        <ProjectCard key={idx} project={project} />
                    ))
                }
            </div>
        </div>
    );
}

export default Home;