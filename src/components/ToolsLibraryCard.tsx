import type { IconType } from "react-icons";
import { RiReactjsLine } from "react-icons/ri";
import { RxDragHandleDots1 } from "react-icons/rx";


type ToolsLibraryCardProps = {
    name: string
    icon: IconType
}


export default function ToolsLibraryCard(props: ToolsLibraryCardProps){
    return <div className={`
        border rounded-lg border-black/10 flex-1 max-w-65.25 min-w-65.25 p-2 flex items-center gap-4 relative group
        hover:border-0 hover:shadow-2xl hover:-translate-y-1
        transition-all ease-out duration-500
        max-sm:w-full max-sm:max-w-full
    `}>
        <div className="w-12.5 h-12.5 bg-accent rounded-lg flex justify-center items-center group-hover:shadow-[0_0_10px_rgba(0,150,0,0.5)] transition-all ease-out duration-500">
            <props.icon className="text-3xl text-colortext-two"/>
        </div>
        <div className="">
            <p className="font-semibold">
                {props.name}
            </p>
        </div>
        <RxDragHandleDots1 className="absolute -right-2.5 text-6xl opacity-10" />

    </div>
}