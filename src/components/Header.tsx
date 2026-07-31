import { NavLinkCtn } from "./NavLinkCtn";


export default function Header(){
    return <header className="h-17.5 flex justify-between items-center px-10">
        
        <div className="relative">
            <div className="absolute bg-emerald-300 p-4 rounded-full z-10 -left-3 -top-0.5"/>
            <span className="font-poppins font-bold tracking-wider relative z-20 text-[20px]">
                <span className="text-white">S</span>ulaiman
            </span>
        </div>
        
        
        <NavLinkCtn />
    </header>
}