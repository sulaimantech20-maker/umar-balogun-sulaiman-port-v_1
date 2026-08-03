    import React, { type RefObject } from "react"
    import { usePageStore } from "../stores/pageStore"

    export const useIntersectionObserver = (page: string, ref: RefObject<HTMLElement | null>) => {

        const {setCurrentPage} = usePageStore()

        React.useEffect(() => {

            if (!ref.current) return

            const observer = new IntersectionObserver(([entry]) => {
                if (entry.intersectionRatio >= 0.9){
                    setCurrentPage(page)
                    // observer.disconnect() IF I want the effect to happen only once
                }
            }, {
                root: null,
                threshold: 0.9,
                rootMargin: "0px"
            })

            observer.observe(ref.current)

            return () => observer.disconnect()
        }, [])

        return ["Value"]
    }