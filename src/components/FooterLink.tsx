import { FaArrowRight } from "react-icons/fa";
import { goToSection } from "../utils/scrollHelper";

type FooterLinkProps = {
    elementId: string
    title: string
}

export default function FooterLink(props: FooterLinkProps){
    return <button 
        className="font-light text-xs flex items-center gap-2 group hover:gap-4 transition-all ease-out duration-500 cursor-pointer text-white/50"
        onClick={() => goToSection(props.elementId)}
    > 
        <FaArrowRight className="group-hover:-rotate-45 group-hover:text-white transition-all ease-out duration-500"/>
        <span className="group-hover:text-colortext-two transition-all ease-out duration-500">
            {props.title}
        </span>
    </button>
}