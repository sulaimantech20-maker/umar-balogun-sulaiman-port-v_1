import { useRef } from "react";
import ExpCard from "../components/ExpCard";
import SkillRateCard from "../components/SkillRateCard";
import ToolsLibraryCard from "../components/ToolsLibraryCard";
import { useCheckIfOnPage } from "../hooks/useCheckIfOnPage";
import { goToSection } from "../utils/scrollHelper";
import { experiences } from "../docs/exp";
import { RiReactjsLine, RiTailwindCssLine } from "react-icons/ri";
import { SiAxios, SiTailwindcss } from "react-icons/si";
import { HiOutlineCircleStack } from "react-icons/hi2";
import { TbBrandFramerMotion } from "react-icons/tb";


export default function Resume(){

    const sectionRef = useRef<HTMLElement | null>(null)

    useCheckIfOnPage("resume", sectionRef)


    return <section 
    ref={sectionRef}
    id="resume"
    className={`
        min-h-dvh font-poppins px-20 flex relative
        max-sm:px-8 max-sm:flex max-sm:flex-col
    `}>
        <div className={`
            sticky left-20 top-0 h-dvh w-60 py-40
            max-sm:static max-sm:h-fit max-sm:pb-5 
        `}>
            <div className="font-semibold space-y-5 flex flex-col items-start [&>button]:cursor-pointer">
                <button onClick={() => goToSection("experience")}>Experience</button>
                <button onClick={() => goToSection("skills")}>Skills</button>
                <button onClick={() => goToSection("tools&libraries")}>Tools & Libraries</button>
            </div>
        </div>

        <div 
        className={`
            w-[calc(100%-240px)] space-y-2 py-40
            max-sm:pt-10 max-sm:w-full
        `}>
            <section id="experience">
                <h2 className="text-[30px] font-semibold text-colortext-two">
                    Experience
                </h2>
                <div className="mt-10 space-y-4">
                    {
                        experiences.map( (exp, i) => <ExpCard key={i} {...exp}/> )
                    }
                </div>
            </section>

            <section className="mt-42" id="skills">
                <h2 className="text-[30px] font-semibold text-colortext-two">
                    Skills
                </h2>
                <div className={`
                    mt-20 space-y-4 flex justify-between
                    max-sm:flex-col
                `}>
                    <SkillRateCard progress={85} name="JavaScript" level="Intermediate" />
                    <SkillRateCard progress={80} name="HTML" level="Intermediate" />
                    <SkillRateCard progress={90} name="TypeScript" level="Intermediate" />
                </div>
            </section>



            <section className="mt-42" id="tools&libraries">
                <h2 className={`
                    text-[30px] font-semibold text-colortext-two
                    max-sm:text-[24px]
                `}>
                    Tools & Libraries
                </h2>
                <div className="mt-10 gap-8 flex justify-start flex-wrap items-center ">
                    <ToolsLibraryCard name="React" icon={RiReactjsLine}/>
                    <ToolsLibraryCard name="TailwindCSS" icon={SiTailwindcss}/>
                    <ToolsLibraryCard name="Axios" icon={SiAxios}/>
                    <ToolsLibraryCard name="Zustand" icon={HiOutlineCircleStack}/>
                    <ToolsLibraryCard name="Motion.dev  " icon={TbBrandFramerMotion}/>
                </div>
            </section>

        </div>
    </section>
}   