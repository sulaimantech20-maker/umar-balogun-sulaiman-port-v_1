import { BiSolidDashboard } from "react-icons/bi"
import { RiDashboard2Line } from "react-icons/ri"
export default function ExpCard(){
    return <article className={`
        p-7 border border-black/10 rounded-xl flex gap-4 pb-16 
        hover:border-0 hover:shadow-xl 
        transition ease-out duration-500
    `}>
        <div className="">
            <div className="w-12.5 h-12.5 bg-accent rounded-lg flex justify-center items-center">
                <RiDashboard2Line />
            </div>
        </div>

        {/* Experience information */}
        <div>
            <span className="text-[14px] font-medium text-colortext-two/70">
                Jan 2012 - Oct 2031
            </span>
            <h3 className="font-semibold text-[20px]">
                Junior Software Developer Intern 
            </h3>
            <p className="text-[14px] mt-3">
                Industrial Training Coordinating Center
            </p>
            <p className="text-[14px] mt-3 opacity-60 leading-6.5">
                A small river named Duden flows by their place and supplies it with the necessary regelialia. It is a paradisematic country, in which roasted parts of sentences fly into your mouth.
            </p>
        </div>
    </article>
}