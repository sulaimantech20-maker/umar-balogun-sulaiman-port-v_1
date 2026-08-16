import type {JSX} from "react"
import { CircularProgress } from "./CircularProgressBar"

type SkillRateCardProps = {
    progress: number
    name: string
    level : "Intermediate" | "Advanced"
}


export default function SkillRateCard(props: SkillRateCardProps): JSX.Element{
    return <div className={`
        border w-65.25 h-73.75 flex justify-center items-center rounded-lg border-black/10 gap-4 flex-col select-none
        hover:border-0 hover:shadow-lg hover:-translate-y-2
        transition-all ease-out duration-500
        max-sm:w-full
    `}>
        <CircularProgress size={150} progress={props.progress}/>
        <p>
            {props.name}
        </p>
        <p className="text-[13px] text-colortext-two font-bold">
            {props.level}
        </p>
    </div>
}