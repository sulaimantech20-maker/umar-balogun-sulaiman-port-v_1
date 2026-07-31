import { useEffect, useRef, useState, type JSX } from "react";
import { NavLink } from "react-router";

type LinkProps = {
    link: string
    title: string
}


export function Link(props: LinkProps): JSX.Element{

    const [isActive, setIsActive] = useState<boolean>(false)
    const anchorRef = useRef<HTMLAnchorElement | null>(null)


    useEffect(() => {
        function checkIsActive(){
            if (!anchorRef.current) return
            const anchor = anchorRef.current

            if (anchor.classList.contains("active")){
                setIsActive(true)
            }
            else{
                setIsActive(false)
            }
            
        }
        checkIsActive()
    }, [])
    

    return <NavLink to={props.link} className={`relative`} ref={anchorRef}>
        {props.title}
        <div className={`
            absolute bg-element h-0.5 rounded -bottom-1.5 origin-center transition ease-out duration-200
            ${isActive ? "w-full" : "w-0"}
        `}/>
    </NavLink>
}