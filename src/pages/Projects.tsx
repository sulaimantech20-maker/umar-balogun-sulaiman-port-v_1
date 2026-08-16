import { useRef } from "react";
import ProjectCard from "../components/ProjectCard";
import { useCheckIfOnPage } from "../hooks/useCheckIfOnPage";
import { projectsArray } from "../docs/projects";


export default function Projects(){

    const sectionRef = useRef<HTMLElement | null>(null)
    useCheckIfOnPage("projects", sectionRef)
    

    return <section 
    ref={sectionRef}
    id="projects"
    className={`
        min-h-dvh font-poppins relative p-20 font-semibold
        max-sm:px-8
    `}>
        <h2 className={`
            text-4xl text-colortext-two  
            max-sm:text-center
        `}>
            My <span className="text-colortext-two/60">Projects</span>
        </h2>
        <div className="mt-30 flex gap-8 flex-wrap">
            {
                projectsArray.map( project => 
                    <ProjectCard key={project.title} {...project}/>
                )
            }
        </div>
    </section>
}