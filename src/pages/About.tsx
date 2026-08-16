import { useRef, type JSX } from "react";
import Infometrics from "../components/Infometrics";
import { useCheckIfOnPage } from "../hooks/useCheckIfOnPage";
import { motion } from "motion/react"
import portfolioImage from "../assets/my_portfolio_picture.png"

export function About(): JSX.Element{

    const sectionRef = useRef<HTMLElement | null>(null)

    const leftDivRef = useRef<  HTMLDivElement | null>(null)
    const rightDivRef = useRef< HTMLDivElement | null>(null) 

    useCheckIfOnPage("about", sectionRef)

    const handleDownloadResume = () => {
        const resumeUrl = new URL("../assets/Umar_Balogun_Sulaiman_Resume.docx", import.meta.url).href;
        const link = document.createElement("a");
        link.href = resumeUrl;
        link.download = "Umar_Balogun_Sulaiman_Resume.docx";
        link.click();
    }


    return <section id="about" ref={sectionRef}
    className={`
        h-180 min-h-180 flex justify-center font-poppins px-20
        max-sm:px-8 
    `}>
        <div className={`
            flex-1 flex justify-end
            max-md:hidden 
        `}
        ref={leftDivRef}
        >
            <figure className="bg-gray-200 h-180 w-120">
                <img src={portfolioImage} alt={"My profile image"} className="object-cover w-full h-full"/>
            </figure>
        </div>

        <div className="flex-1 flex items-center h-full" ref={rightDivRef}>

            <div className="ml-10 max-w-140 max-md:ml-0">
                <h2 className={`
                    text-[42px] font-medium
                    max-sm:text-3xl
                `}>About me</h2>
                <p className={`
                    opacity-60 text-[16px] leading-7 mt-6
                    max-sm:text-sm max-sm:leading-6
                `}>
                    I'm a self-taught software developer focused on building clean, interactive web experiences with React, TypeScript, and modern frontend technologies. I'm currently transitioning into full-stack development, expanding my skills across backend systems, databases, APIs, and application architecture.
                </p>

                {/* infometrics */}
                <div className="space-y-3 mt-10">
                    <Infometrics title="Name" value="Sulaiman Umar-Balogun"/>
                    <Infometrics title="Date of birth" value="January 25, 2004"/>
                    <Infometrics title="Email" value="sulaiman.tech20@gmail.com"/>
                    <Infometrics title="Phone" value="+234-916-370-1212"/>
                </div>

                {/* Project completed */}
                <div className="mt-8">
                    <span className="text-colortext-two text-[24px] mr-2">3</span> Projects completed
                </div>
                
                <div className="perspective-[100000px] transform-3d w-fit h-fit">
                    <motion.button 
                    onClick={handleDownloadResume}
                    className="text-xs text-white px-6 py-4 rounded uppercase tracking-widest mt-6 bg-black relative group perspective-1000px transform-3d translate-z-200 group overflow-hidden cursor-pointer"
                    whileHover={{
                        rotateX: 10,
                        rotateY: 10,
                        translateX: 5,
                        translateY: -5,
                        boxShadow: "-5px 5px 5px rgba(54, 223, 81, 0.8)"
                    }}
                    whileTap={{
                        translateX: 0,
                        translateY: 0,
                        boxShadow: "0px 0px 0px rgba(54, 223, 81, 0.8)"
                    }}
                    transition={{
                        duration: 0.6,
                        ease: "easeOut"
                    }}
                    >
                        <span className="group-hover:text-colortext-two transition-colors duration-600 ease-out">
                            Download CV
                        </span>
                        
                        <div className="w-1/2 h-0.75 bg-linear-to-r from-transparent via-colortext-two to-transparent absolute bottom-0 left-1/2 -translate-x-1/2"/>

                        <div className="w-full h-4 bg-linear-to-r from-transparent via-green-600 to-transparent absolute -bottom-2 left-1/2 -translate-x-1/2 blur-sm opacity-0 group-hover:opacity-100 transition-opacity ease-out duration-600"/>
                    </motion.button>
                </div>
                
            </div>
        </div>
    </section>
}