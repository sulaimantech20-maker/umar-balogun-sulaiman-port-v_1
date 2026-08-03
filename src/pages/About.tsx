import { useRef, type JSX } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import Infometrics from "../components/Infometrics";

export function About(): JSX.Element{

    const sectionRef = useRef<HTMLElement | null>(null)
    const data = useIntersectionObserver("about", sectionRef)

    return <section id="about" ref={sectionRef}
    className="h-180 min-h-180 flex justify-center font-poppins px-20">
        <div className="flex-1 flex justify-end">
            <figure className="bg-gray-200 h-180 w-120">
                <img src={""} alt={"My profile image"} />
            </figure>
        </div>
        <div className="flex-1 flex items-center h-full">
            <div className="ml-10 max-w-140">
                <h2 className="text-[42px] font-medium">About me</h2>
                <p className="opacity-60 text-[16px] leading-7 mt-6">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate nesciunt, similique laborum vitae aliquam mollitia facilis adipisci tempora repellendus explicabo a amet, magnam ea nihil ipsum quos, et incidunt.
                </p>

                {/* infometrics */}
                <div className="space-y-3 mt-10">
                    <Infometrics title="Name" value="Sulaiman Umar-Balogun"/>
                    <Infometrics title="Date of birth" value="January 25, 2004"/>
                    <Infometrics title="Email" value="sulaiman.tech20@gmail.com"/>
                    <Infometrics title="Phone" value="+234-91-6370-1212"/>
                </div>

                {/* Project completed */}
                <div className="mt-8">
                    <span className="text-colortext-two text-[24px] mr-2">3</span> Projects completed
                </div>

                <button className="text-xs bg-colortext-two text-white px-4 py-3.5 rounded uppercase tracking-widest mt-6">
                    Download CV
                </button>
            </div>
        </div>
    </section>
}