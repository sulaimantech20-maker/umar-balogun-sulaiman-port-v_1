import { useForm, ValidationError } from "@formspree/react"
import { useEffect, useState } from "react";
import { BiCheckCircle } from "react-icons/bi";
import { BsX } from "react-icons/bs";
import { FaX } from "react-icons/fa6";

export default function ContactForm(){

    const [state, handleSubmit] = useForm("xwlelnaq");
    const [isSuccessModal, setIsSuccessModal] = useState(false)

    useEffect(() => {
        if(!state.succeeded) return
        setIsSuccessModal(true)
    }, [state.succeeded])



    return (    
        <form onSubmit={handleSubmit} className={`
            w-full h-full max-w-full max-h-full font-normal text-[13px] space-y-6
        `}>
            <input type="text" placeholder="Your Name"
                name="name"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500"
                required
            />

            <input type="email" placeholder="Your Email"
                name="email"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500"
                required
            />

            <ValidationError 
                prefix="Email" 
                field="email"
                errors={state.errors}
            />

            <input type="text" placeholder="Subject"
                name="subject"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500"
            />

            <textarea placeholder="Message"
                name="message"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500 resize-none h-50"
                required
            />

            <ValidationError 
                prefix="Message" 
                field="message"
                errors={state.errors}
            />

            <button type="submit" className="text-xs text-white bg-colortext-two uppercase px-4 py-3 rounded tracking-widest cursor-pointer">
                Send Message
            </button>

            {/* SuccessFully submitted div */}
            {
                isSuccessModal && 
                <div className="fixed h-dvh w-full bg-neutral-900/30 top-0 left-0 flex justify-center items-center">
                    <div className="w-85 h-50 bg-neutral-50 rounded shadow-[4px_4px_4px_rgba(0,0,0,0.2)] flex justify-center items-center flex-col gap-4 px-8 relative">
                        <BiCheckCircle className="text-6xl text-colortext-two"/>
                        <h3 className="font-semibold text-lg">
                            Message Successfully Sent
                        </h3>
                        <p className="text-center text-[11px] text-neutral-700">
                            A response will be sent back to you shortly, I look forward to working with you. 
                        </p>

                        <button 
                        type="button"
                        className="absolute top-4 right-6 text-2xl cursor-pointer active:scale-90 transition-all ease-out duration-500"
                        onClick={() => setIsSuccessModal(false)}
                        >
                            <BsX />
                        </button>
                    </div>
                </div>
            }

        </form>
    );
}