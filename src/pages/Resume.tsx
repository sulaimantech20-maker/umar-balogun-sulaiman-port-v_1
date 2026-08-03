import ExpCard from "../components/ExpCard";
import SkillRateCard from "../components/SkillRateCard";
import ToolsLibraryCard from "../components/ToolsLibraryCard";


export default function Resume(){
    return <section className="min-h-dvh font-poppins px-20 flex relative">
        <div className="sticky left-20 top-0 h-dvh w-60 py-40">
            <ul className="font-semibold space-y-5">
                <li>Experience</li>
                <li>Languages</li>
                <li>Tools & Libraries</li>
            </ul>
        </div>
        <div className="w-[calc(100%-240px)] space-y-2 py-40">

            <section>
                <h2 className="text-[30px] font-semibold text-colortext-two">
                    Experience
                </h2>
                <div className="mt-10 space-y-4">
                    <ExpCard />
                    <ExpCard />
                    <ExpCard />
                </div>
            </section>

            <section className="mt-22">
                <h2 className="text-[30px] font-semibold text-colortext-two">
                    Skills
                </h2>
                <div className="mt-10 space-y-4 flex justify-between">
                    <SkillRateCard />
                    <SkillRateCard />
                    <SkillRateCard />
                </div>
            </section>

            <section className="mt-22">
                <h2 className="text-[30px] font-semibold text-colortext-two">
                    Tools & Libraries
                </h2>
                <div className="mt-10 space-y-4 flex justify-between flex-wrap items-center">
                    <ToolsLibraryCard />
                    <ToolsLibraryCard />
                    <ToolsLibraryCard />
                    <ToolsLibraryCard />
                    <ToolsLibraryCard />
                </div>
            </section>

        </div>
    </section>
}   