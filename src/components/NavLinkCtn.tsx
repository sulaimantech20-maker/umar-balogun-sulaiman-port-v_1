import type { JSX } from "react";
import { Link } from "./Link";

export function NavLinkCtn(): JSX.Element {
    return <nav className="py-2 flex gap-12 text-[18px] cursor-pointer ">
        <Link title="Home" link="/" />
        <Link title="About" link="/about" />
        {/* <Link title="Resume" link="/" />
        <Link title="Projects" link="/" />
        <Link title="Contact" link="/" /> */}
    </nav>
}