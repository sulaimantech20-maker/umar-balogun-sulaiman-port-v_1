import type { ProjectCardProps } from "../components/ProjectCard";
import ChefClaudeImage from "../assets/projects/screencapture-chef-claude-scrimba-project-su-aima-zeta-vercel-app-2026-08-09-21_59_10.png"
import MemeGeneratorImage from "../assets/projects/meme-generator.png"
import CampusLayoutPlannerImage from "../assets/projects/campus-layout-planner.png"


export const projectsArray: ProjectCardProps[] = [
    {
        image: ChefClaudeImage,
        title: "Chef Claude",
        link: "https://chef-claude-scrimba-project-su-aima-zeta.vercel.app/",
        description: "A React app that generates AI-powered recipe suggestions based on ingredients users enter."
    },
    {
        image: MemeGeneratorImage,
        title: "Meme Generator",
        link: "https://meme-generator-three-brown.vercel.app/",
        description: "A React + TypeScript app for creating custom memes with templates from Imgflip API, featuring real-time previews and image export functionality."
    },
    {
        image: CampusLayoutPlannerImage,
        title: "Campus Layout Planner",
        link: "https://campus-layout-planner.vercel.app/",
        description: "An interactive React/TypeScript application that allows users to design and test campus building layouts."
    }
]