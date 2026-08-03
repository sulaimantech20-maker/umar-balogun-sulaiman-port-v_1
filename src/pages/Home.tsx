import { useRef } from "react"
import { useIntersectionObserver } from "../hooks/useIntersectionObserver"

export default function Home(){

    const sectionRef = useRef<HTMLElement | null>(null)
    const data = useIntersectionObserver("home", sectionRef)
    

    return <section id="home" ref={sectionRef} className="h-dvh min-h-dvh relative flex justify-center items-center flex-col font-poppins">
        {/* Background half color design */}
        <div className="bg-accent w-1/2 absolute left-0 top-0 h-full -z-1"/>

        <p className="uppercase font-semibold tracking-widest">
            Hey! I am
        </p>
        <h1 className="text-[60px] font-[800]">
            Sulaiman Umar-Balogun
        </h1>
        <p className="text-[32px]">I'm a <span className="text-colortext-two underline ">Web Developer.</span></p>
    </section>
}