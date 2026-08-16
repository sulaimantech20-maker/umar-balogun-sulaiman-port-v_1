import { useEffect, useRef, useState, type JSX } from "react";
import { goToSection } from "../utils/scrollHelper";
import { usePageStore } from "../stores/pageStore";
import { motion } from "motion/react"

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

    const childrenVariant = {
        "initial": {
            opacity: 0,
            y: 20,
        },
        "animate": {
            opacity: 1,
            y: 0
        }
    }
    

    return <motion.button  className={`relative group cursor-pointer`} 
    onClick={() => goToSection(`${props.link}`)}
    variants={childrenVariant}
    >
        {props.title}
        <div className={`
            absolute w-0 bg-element h-0.5 rounded -bottom-1.5 origin-center
            group-hover:animate-[animateAnchor_500ms_ease-out_forwards]
            ${isActive ? "animate-[animateAnchor_500ms_ease-out_forwards]" : undefined }

            max-sm:hidden
        `}/>
    </motion.button>
}