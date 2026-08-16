import type { IconType } from "react-icons";


type ContactCardProps = {
    title: string
    value: string
    icon: IconType
}


export default function ContactCard(props: ContactCardProps){
    return <div className={`
        w-76.5 h-62.75 border border-black/10 rounded-lg flex justify-center items-center flex-col gap-4 
        max-sm:w-full
    `}>
        <div className="w-14 h-14 bg-accent rounded-lg flex justify-center items-center">
            <props.icon />  
        </div>
        <p>
            {props.title}
        </p>
        <p className="font-normal text-[13px] text-colortext-two">
            {props.value}
        </p>
    </div>
}