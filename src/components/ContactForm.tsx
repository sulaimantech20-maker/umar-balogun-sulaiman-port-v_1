export default function ContactForm(){

    async function sendMessageToMyEmail(formData: FormData) {
        const contactName = formData.get("contact_name");
        const contactEmail = formData.get("contact_email");
        const contactSubject = formData.get("contact_subject");
        const contactMessage = formData.get("contact_message");

        console.log({
            contactName,
            contactEmail,
            contactSubject,
            contactMessage,
        });
    }

    return (    
        <form action={sendMessageToMyEmail} className="w-full h-full max-w-full max-h-full font-normal text-[13px] space-y-6">
            <input type="text" placeholder="Your Name"
                name="contact_name"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500"
                required
            />

            <input type="email" placeholder="Your Email"
                name="contact_email"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500"
                required
            />

            <input type="text" placeholder="Subject"
                name="contact_subject"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500"
            />

            <textarea placeholder="Message"
                name="contact_message"
                className="border-0 outline outline-black/10 bg-background rounded px-3 w-full py-3 focus:outline-colortext-two transition ease-out duration-500 resize-none h-50"
                required
            />

            <button type="submit" className="text-xs text-white bg-colortext-two uppercase px-4 py-3 rounded tracking-widest cursor-pointer">
                Send Message
            </button>
        </form>
    );
}