import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { NavLinkCtn } from "./NavLinkCtn";


type HeaderProps = {
    rootLayoutElement: RefObject<HTMLElement | null>
}


export default function Header(props: HeaderProps){

    const headerRef = useRef<HTMLElement | null>(null)
    const [isFixed, setIsFixed] = useState(false)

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



    return <header className={`
        h-17.5 flex justify-between items-center px-20 top-0 left-0 w-full z-100
        transition-all duration-300 ease-out 
        ${isFixed ? "fixed bg-white shadow-2xl" : "absolute bg-transparent shadow-none"}
    `}
    ref={headerRef}
    >
        <div className="relative">
            <div className="absolute bg-emerald-300 p-4 rounded-full z-10 -left-3 -top-0.5"/>
            <span className="font-poppins font-bold tracking-wider relative z-20 text-[20px]">
                <span className="text-white">S</span>ulaiman
            </span>
        </div>
        
        <NavLinkCtn />
    </header>
}