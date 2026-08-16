import ContactCard from "../components/ContactCard";
import PlaceHolderImage from "../assets/project_placeholder_images.jpg"
import ContactForm from "../components/ContactForm";
import { useCheckIfOnPage } from "../hooks/useCheckIfOnPage";
import { useRef } from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact(){

    const sectionRef = useRef<HTMLElement | null>(null)
    useCheckIfOnPage("contact", sectionRef)


    return <section 
    ref={sectionRef}
    id="contact"
    className={`
        min-h-dvh font-poppins relative p-20 pb-0 font-semibold
        max-sm:px-8
    `}>
        <h1 className="text-4xl text-colortext-two text-center">
            Contact Me
        </h1>


        <p className="font-normal text-center mx-auto max-w-150 text-[14px] opacity-60 mt-6">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
        </p>


        <div className={`
            flex justify-center mt-16 gap-6
            max-sm:flex-col
        `}>
            <ContactCard icon={FaPhone} title="Phone" value="+234-916-370-1212" />
            <ContactCard icon={FaEnvelope} title="Email" value="sulaiman.tech20@gmail.com" />
        </div>


        <div className={`
            w-full h-150 mt-16 flex
            max-sm:flex-col-reverse max-sm:h-fit
        `}>
            <div className="flex-1 bg-gray-50">
                <figure className="w-full h-full bg-red-400 max-w-full max-h-full">
                    <img src={PlaceHolderImage} alt="My Contact Profile Image" 
                    className="w-full h-full object-cover object-bottom-left"
                    />
                </figure>
            </div>

            {/* Form */}
            <div className={`
                flex-1 bg-accent/40 rounded-r-lg p-14 
                max-sm:p-4 max-sm:pt-10
            `}>
                <ContactForm />
            </div>
        </div>
    </section>
}