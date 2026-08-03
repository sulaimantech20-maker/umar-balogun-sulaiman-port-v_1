import ProjectCard from "../components/ProjectCard";


export default function Projects(){
    return <section className="min-h-dvh font-poppins relative p-20 font-semibold">
        <h2 className="text-4xl text-colortext-two">
            My <span className="text-colortext-two/60">Projects</span>
        </h2>
        <div className="mt-30 flex gap-8 flex-wrap">
            <ProjectCard />
            <ProjectCard />
            <ProjectCard />
            <ProjectCard />
            {/* <ProjectCard />
            <ProjectCard /> */}
        </div>
    </section>
}