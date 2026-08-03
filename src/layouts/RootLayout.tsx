import { useRef } from "react"
import type { JSX, ReactNode } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"

export default function RootLayout({children}: {children: ReactNode}): JSX.Element{

    const rootLayoutElement = useRef<HTMLElement | null>(null)

    return <main 
    className="h-dvh w-vw max-w-vw min-h-dvh overflow-y-auto"
    ref={rootLayoutElement}
    >
        <Header rootLayoutElement={rootLayoutElement} />
        {children}
        <Footer />
    </main>
}