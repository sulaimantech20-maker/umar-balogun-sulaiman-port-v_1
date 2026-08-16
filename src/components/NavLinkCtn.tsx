import type { JSX } from "react";
import { Link } from "./Link";
import {motion} from "motion/react"

export function NavLinkCtn(): JSX.Element {

    

    return <motion.nav className={`
        py-2 flex gap-12 text-[18px] cursor-pointer
        max-sm:absolute max-md:hidden
    `}
    transition={{
        ease: "easeInOut",
        duration: 0.5,
        staggerChildren: 0.3
    }}
    initial="initial"
    animate="animate"
    >
        <Link title="Home" link="home" />
        <Link title="About" link="about" />
        <Link title="Resume" link="resume" />
        <Link title="Projects" link="projects" />
        <Link title="Contact" link="contact" />
        {/* <Link title="Resume" link="/" />
        <Link title="Projects" link="/" />
        <Link title="Contact" link="/" /> */}
    </motion.nav>
}