import { BsTwitterX } from "react-icons/bs";
import FooterLink from "./FooterLink";
import { FaEnvelope, FaPhone } from "react-icons/fa";


export default function Footer(){
    return <footer className="px-20 pb-40 py-10 bg-black font-poppins flex justify-between text-white">

        {/* About */}
        <div className="max-w-60 font-light">
            <h4 className="text-[22px] font-semibold">About</h4>
            <p className="text-white opacity-60 text-xs mt-8 leading-6">
                Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
            </p>
            <div className="mt-10 flex gap-5">
                <a className="bg-gray-50/10 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer group transition ease-out duration-500 hover:-translate-y-1">
                    <BsTwitterX className="text-white/60 group-hover:text-colortext-two transition-all ease-out duration-500 " />
                </a>
                <a className="bg-gray-50/10 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer group transition ease-out duration-500 hover:-translate-y-1">
                    <BsTwitterX className="text-white/60 group-hover:text-colortext-two transition-all ease-out duration-500 " />
                </a>
                <a className="bg-gray-50/10 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer group transition ease-out duration-500 hover:-translate-y-1">
                    <BsTwitterX className="text-white/60 group-hover:text-colortext-two transition-all ease-out duration-500 " />
                </a>
                <a className="bg-gray-50/10 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer group transition ease-out duration-500 hover:-translate-y-1">
                    <BsTwitterX className="text-white/60 group-hover:text-colortext-two transition-all ease-out duration-500 " />
                </a>
            </div>
        </div>
        
        {/* Links */}
        <div className="max-w-60 min-w-55">
            <h4 className="text-[22px] font-semibold">Links</h4>

            <div className="mt-10 flex flex-col gap-5">
                <FooterLink />
                <FooterLink />
                <FooterLink />
                <FooterLink />
                <FooterLink />
            </div>
        </div>

        {/* Contact */}
        <div className="max-w-60 min-w-55">
            <h4 className="text-[22px] font-semibold">Have Questions?</h4>

            <div className="mt-10 flex flex-col gap-5 text-xs">
                {/* Phone */}
                <div className="flex items-center gap-4 text-white/60">
                    <FaPhone className="rotate-90"/>
                    <span>+234-91-6370-1212</span>
                </div>
                {/* Email */}
                <div className="flex items-center gap-4 text-white/60">
                    <FaEnvelope />
                    <span>sulaiman.tech20@gmail.com</span>
                </div>
            </div>
        </div>
    </footer>
}