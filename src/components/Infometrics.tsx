
type InfometricsProps = {
    title: string
    value: string
}

export default function Infometrics(props: InfometricsProps){
    return <div className={`
        w-full flex p-3 pl-5 bg-accent/30 rounded-md gap-2
        max-sm:text-[12px]
    `}>
        <span className="min-w-26.5 font-medium">
            {props.title}:
        </span>
        <p className="opacity-60">{props.value}</p>
    </div>
}