import { BiArrowToRight } from "react-icons/bi";
import { IoMdArrowBack, IoMdArrowRoundForward } from "react-icons/io";
import PlaceHolderImage from "../assets/project_placeholder_images.jpg"

export default function ProjectCard(){
    return <a
        className={`
            group rounded-lg border border-black/10 p-5 flex gap-6 cursor-pointer min-w-133.25 max-w-133.25
            hover:-translate-y-3 hover:shadow-md hover:border-black/0
            transition-all ease-out duration-500
        `}
    >
        <div className="flex gap-6 group-hover:translate-x-4 transition-all ease-out duration-500">
            <div>
                <figure className="w-35 h-35 rounded-lg overflow-hidden">
                    <img src={PlaceHolderImage} alt="Project Image" 
                    className="w-full h-full object-cover"
                    />
                </figure>
            </div>
            <div>
                <h3 className="text-[35.2px]">Project Title</h3>
                <p className="font-normal leading-5 mt-2 text-black/60 font-inter max-w-300 text-xs">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit quibusdam non aliquam illum molestiae voluptates quisquam tenetur
                </p>
            </div>
        </div>
        
        <div className="flex items-center group-hover:-translate-y-3 transition-all ease-out duration-500 ">
            <IoMdArrowBack className="text-3xl rotate-135 text-colortext-two"/>
        </div>
    </a>
}