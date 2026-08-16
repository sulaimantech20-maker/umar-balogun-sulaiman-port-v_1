import { useEffect, useRef } from "react"
import type { JSX, ReactNode } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { usePageStore } from "../stores/pageStore"


export default function RootLayout({children}: {children: ReactNode}): JSX.Element{

    const rootLayoutElement = useRef<HTMLElement | null>(null)
    const { setRootScroll } = usePageStore()

    // Page store scroll container
    useEffect(() => {
        if(!rootLayoutElement.current) return

        setRootScroll(rootLayoutElement)
        
    }, [rootLayoutElement])


    return <main 
    className="h-dvh w-vw max-w-vw min-h-dvh overflow-y-auto"
    ref={rootLayoutElement}
    >
        <Header rootLayoutElement={rootLayoutElement} />
        {children}
        <Footer />
    </main>
}