import { useEffect, useRef, useState, type JSX } from "react";
import { goToSection } from "../utils/scrollHelper";
import { usePageStore } from "../stores/pageStore";

type LinkProps = {
    link: string
    title: string
}


export function Link(props: LinkProps): JSX.Element{

    const [isActive, setIsActive] = useState<boolean>(false)
    const {currentPage} = usePageStore()


    useEffect(() => {
        function checkIsActive(){
            if (currentPage === props.link){
                setIsActive(true)
            }
            else{
                setIsActive(false)
            }
        }
        checkIsActive()
    }, [currentPage])
    

    return <button  className={`relative group cursor-pointer`} 
    onClick={() => goToSection(`${props.link}`)}
    >
        {props.title}
        <div className={`
            absolute w-0 bg-element h-0.5 rounded -bottom-1.5 origin-center
            group-hover:animate-[animateAnchor_500ms_ease-out_forwards]
            ${isActive ? "animate-[animateAnchor_500ms_ease-out_forwards]" : undefined }
        `}/>
    </button>
}