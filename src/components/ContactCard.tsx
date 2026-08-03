import { BsPhoneFill } from "react-icons/bs";
import { FaPhone } from "react-icons/fa";
import { PiPhone } from "react-icons/pi";


export default function ContactCard(){
    return <div className="w-76.5 h-62.75 border border-black/10 rounded-lg flex justify-center items-center flex-col gap-4">
        <div className="w-14 h-14 bg-accent rounded-lg flex justify-center items-center">
            <FaPhone />  
        </div>
        <p>
            Phone
        </p>
        <p className="font-normal text-[13px] text-colortext-two">
            +234-91-6370-1212
        </p>
    </div>
}