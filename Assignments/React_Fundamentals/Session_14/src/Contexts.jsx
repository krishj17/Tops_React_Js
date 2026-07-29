import { createContext } from "react";
import image from "./assets/images.jpg"

export const UserContext = createContext({
    name: "Adam Hull",
    profile_pic: image,
    bio: "He is a valeryon, dragon rider and a knight in black camp."
})

export const SocialLinkContext = createContext([
    {name: "insta", link: "https://insta.com/adamhull"},
    {name: "linkedin", link: "https://linkedin.com/in/adamhull"},
    {name: "github", link: "https://github.com/adamhull25"}
])

export const ProjectContext = createContext([
    {
        title:"InstaBio App",
        description:"A clean, minimal bio link tree built with React and Tailwind CSS.",
        tags:["React", "Tailwind"],
        link:"#",
    },
    {
        title:"Streamer App",
        description:"A clean, minimal streaming app using djano with drm licnesing",
        tags:["Django", "drm"],
        link:"#",
    }
])