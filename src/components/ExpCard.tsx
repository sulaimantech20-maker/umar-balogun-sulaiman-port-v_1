import { BiSolidDashboard } from "react-icons/bi"
import { RiDashboard2Line } from "react-icons/ri"




export type ExpCardProps = {
    duration: string
    position: string
    location: string
    shortDescription: string
}


export default function ExpCard(props: ExpCardProps){
    return <article className={`
        p-7 border border-black/10 rounded-xl flex gap-4 pb-16 
        hover:border-0 hover:shadow-xl 
        transition ease-out duration-500

        max-sm:pb-10 max-sm:w-full
    `}>
        <div className="">
            <div className="w-12.5 h-12.5 bg-accent rounded-lg flex justify-center items-center">
                <RiDashboard2Line />
            </div>
        </div>

        {/* Experience information */}
        <div>
            <span className="text-[14px] font-medium text-colortext-two/70">
                {props.duration}
            </span>
            <h3 className="font-semibold text-[20px]">
                {props.position}
            </h3>
            <p className="text-[14px] mt-3">
                {props.location}
            </p>
            <p className="text-[14px] mt-3 opacity-60 leading-6.5">
                {props.shortDescription}
            </p>
        </div>
    </article>
}