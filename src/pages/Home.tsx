import { useRef } from "react"
import { useCheckIfOnPage } from "../hooks/useCheckIfOnPage"
import { motion, type Variant } from "motion/react"


export default function Home(){

    const sectionRef = useRef<HTMLElement | null>(null)
    
    useCheckIfOnPage("home", sectionRef)


    // Motion Variants

    const homeChildrenVariant = {
        initial: {
            opacity: 0,
            y: -30
        },
        animate: {
            opacity: 1,
            y: 0
        }
    }

    return <motion.section id="home" ref={sectionRef} className={`
        h-dvh min-h-dvh relative flex justify-center items-center flex-col font-poppins 
        max-sm:space-y-5
    `}
    initial={"initial"}
    animate={"animate"}
    transition={{
        duration: 0.5,
        staggerChildren: 0.2,
        ease: "easeOut",
        delayChildren: 0.5
    }}
    >
        {/* Background half color design */}
        <div className="bg-accent w-1/2 absolute left-0 top-0 h-full -z-1"/>

        <motion.p className="uppercase font-semibold tracking-widest"
            variants={homeChildrenVariant}
        >
            Hey! I am
        </motion.p>
        <motion.h1 className={`
            text-[60px] font-extrabold text-center 
            max-sm:text-4xl
        `}
            variants={homeChildrenVariant}
        >
            Sulaiman <br className="hidden max-sm:block"/>Umar-Balogun
        </motion.h1>
        <motion.p className={`
            text-[32px]
            max-sm:text-xl
        `}
            variants={homeChildrenVariant}
        >I'm a <span className="text-colortext-two underline ">Web Developer.</span></motion.p>
    </motion.section>
}