import { IoMdArrowBack } from "react-icons/io";

export type ProjectCardProps = {
    image: string
    title: string
    description: string
    link: string
}


export default function ProjectCard(props: ProjectCardProps){
    return <a
        className={`
            group rounded-lg border border-black/10 p-5 flex gap-6 cursor-pointer min-w-133.25 max-w-133.25
            hover:-translate-y-3 hover:shadow-md hover:border-black/0
            transition-all ease-out duration-500

            max-sm:flex-col max-sm:min-w-full max-sm:max-w-full
        `}
        target="_blank"
        href={props.link}
    >
        <div className={`
            flex gap-6 group-hover:translate-x-4 transition-all ease-out duration-500
            max-sm:flex-col
        `}>
            <div>
                <figure className={`
                    w-35 h-35 rounded-lg overflow-hidden
                    max-sm:w-20 max-sm:h-20
                `}>
                    <img src={props.image} alt="Project Image" 
                    className="w-full h-full object-cover"
                    />
                </figure>
            </div>
            <div>
                <h3 className="text-[28px]">{props.title}</h3>
                <p className="font-normal leading-5 mt-2 text-black/60 font-inter max-w-300 text-xs">
                    {props.description}
                </p>
            </div>
        </div>
        
        <div className="flex items-center group-hover:-translate-y-3 transition-all ease-out duration-500 ">
            <IoMdArrowBack className="text-3xl rotate-135 text-colortext-two"/>
        </div>
    </a>
}