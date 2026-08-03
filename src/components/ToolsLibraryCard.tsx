import { RiReactjsLine } from "react-icons/ri";
import { RxDragHandleDots1 } from "react-icons/rx";


export default function ToolsLibraryCard(){
    return <div className={`
        border rounded-lg border-black/10 flex-1 max-w-65.25 min-w-65.25 p-2 flex items-center gap-4 relative
        hover:border-0 hover:shadow-2xl hover:-translate-y-1
        transition-all ease-out duration-500
    `}>
        <div className="w-12.5 h-12.5 bg-accent rounded-lg flex justify-center items-center">
            <RiReactjsLine className="text-3xl text-colortext-two"/>
        </div>
        <div className="">
            <p className="font-semibold">
                React
            </p>
        </div>
        <RxDragHandleDots1 className="absolute -right-2.5 text-6xl opacity-10" />

    </div>
}