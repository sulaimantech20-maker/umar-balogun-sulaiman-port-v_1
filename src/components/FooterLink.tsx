import { FaArrowRight } from "react-icons/fa";


export default function FooterLink(){
    return <button className="font-light text-xs flex items-center gap-2 group hover:gap-4 transition-all ease-out duration-500 cursor-pointer text-white/50"> 
        <FaArrowRight className="group-hover:-rotate-45 group-hover:text-white transition-all ease-out duration-500"/>
        <span className="group-hover:text-colortext-two transition-all ease-out duration-500">
            Home
        </span>
    </button>
}