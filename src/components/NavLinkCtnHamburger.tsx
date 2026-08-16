import type { JSX } from "react";
import { Link } from "./Link";

type NavLinkCtnHamburgerProps = {
    isHamburgerMenuOpen: boolean
}

export function NavLinkCtnHamburger(props: NavLinkCtnHamburgerProps): JSX.Element {
    return <nav className={`
        gap-12 absolute text-[18px] cursor-pointer hidden flex-col w-dvw -left-8 top-17
        max-md:flex transition-all ease-out duration-500 overflow-hidden bg-background
        ${props.isHamburgerMenuOpen ? "h-120  shadow-2xl" : "h-0 shadow-none"}
    `}>
        <div className="mb-2"/>
        <Link title="Home" link="home" />
        <Link title="About" link="about" />
        <Link title="Resume" link="resume" />
        <Link title="Projects" link="projects" />
        <Link title="Contact" link="contact" />
        {/* <Link title="Resume" link="/" />
        <Link title="Projects" link="/" />
        <Link title="Contact" link="/" /> */}
    </nav>
}