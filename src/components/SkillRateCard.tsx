import type {JSX} from "react"

export default function SkillRateCard(): JSX.Element{
    return <div className={`
        border w-65.25 h-73.75 flex justify-center items-center rounded-lg border-black/10 gap-4 flex-col select-none
        hover:border-0 hover:shadow-lg hover:-translate-y-2
        transition-all ease-out duration-500
    `}>
        <div className="w-37.5 h-37.5 relative">
            <div className="bg-colortext-two rounded-full w-full h-full"/>
            <div className="w-[calc(100%-12px)] h-[calc(100%-12px)] absolute top-1.5 left-1.5 bg-white rounded-full flex justify-center items-center">
                <p className="font-bold text-[26px] ">
                    90
                </p>
                %
            </div>
        </div>
        <p>
            Javascript
        </p>
        <p className="text-[13px] text-colortext-two font-bold">
            Advanced
        </p>
    </div>
}