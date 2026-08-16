import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { NavLinkCtn } from "./NavLinkCtn";
import { FaHamburger } from "react-icons/fa";
import { GiHamburger, GiHamburgerMenu } from "react-icons/gi";
import { NavLinkCtnHamburger } from "./NavLinkCtnHamburger";
import {motion} from "motion/react"

type HeaderProps = {
    rootLayoutElement: RefObject<HTMLElement | null>
}


export default function Header(props: HeaderProps){

    const headerRef = useRef<HTMLElement | null>(null)
    const [isFixed, setIsFixed] = useState(false)
    const [isBurgerMenuOpen, setIsBurgerMenuOpen] = useState(false)

    useEffect(() => {
        if (headerRef.current === null || props.rootLayoutElement.current === null ) return

        const header = headerRef.current
        const rootLayoutElement = props.rootLayoutElement.current
        const threshold = header.offsetHeight + 300

        function handlePositionSwitch(){
            const shouldFix = rootLayoutElement.scrollTop > threshold
            setIsFixed(shouldFix)
        }

        rootLayoutElement.addEventListener("scroll", handlePositionSwitch)

        return () => rootLayoutElement.removeEventListener("scroll", handlePositionSwitch)
    }, [props.rootLayoutElement])

    function handleHamburgerClick(){
        setIsBurgerMenuOpen(!isBurgerMenuOpen)
    }


    return <motion.header className={`
        h-17.5 px-20 top-0 left-0 w-full z-100
        transition-all duration-300 ease-out

        max-sm:px-8 max-sm:bg-white max-sm:shadow-lg

        ${isFixed ? "fixed bg-white shadow-2xl" : "absolute bg-transparent shadow-none"}
    `}
    ref={headerRef}
    transition={{
        ease: "easeInOut",
        duration: 0.5
    }}
    initial={"initial"}
    animate={"animate"}
    >
        <div className="relative flex justify-between items-center h-full w-full">
            <div className="relative">
                <div className="absolute bg-emerald-300 p-4 rounded-full z-10 -left-3 -top-0.5"/>
                <span className="font-poppins font-bold tracking-wider relative z-20 text-[20px]">
                    <span className="text-white">S</span>ulaiman
                </span>
            </div>
            
            <NavLinkCtn /> 

        
            <button className={`
                items-center gap-2 hidden
                max-md:flex
            `}
            onClick={handleHamburgerClick}
            >
                <GiHamburgerMenu/>
                Menu
            </button>

            <NavLinkCtnHamburger isHamburgerMenuOpen={isBurgerMenuOpen} />
        </div>
    </motion.header>
}