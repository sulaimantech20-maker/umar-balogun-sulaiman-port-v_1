import ContactCard from "../components/ContactCard";
import PlaceHolderImage from "../assets/project_placeholder_images.jpg"
import ContactForm from "../components/ContactForm";

export default function Contact(){
    return <section className="min-h-dvh font-poppins relative p-20 pb-0 font-semibold">
        <h1 className="text-4xl text-colortext-two text-center">
            Contact Me
        </h1>


        <p className="font-normal text-center mx-auto max-w-150 text-[14px] opacity-60 mt-6">
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
        </p>


        <div className="flex justify-center mt-16 gap-6">
            <ContactCard />
            <ContactCard />
        </div>


        <div className="w-full h-150 mt-16 flex">
            <div className="flex-1 bg-gray-50">
                <figure className="w-full h-full bg-red-400 max-w-full max-h-full">
                    <img src={PlaceHolderImage} alt="My Contact Profile Image" 
                    className="w-full h-full object-cover object-bottom-left"
                    />
                </figure>
            </div>

            {/* Form */}
            <div className="flex-1 bg-accent/40 rounded-r-lg p-14 ">
                <ContactForm />
            </div>
        </div>
    </section>
}