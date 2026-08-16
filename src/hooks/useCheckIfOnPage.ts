import { useEffect, type RefObject } from "react";
import { usePageStore } from "../stores/pageStore";


export function useCheckIfOnPage(page: string, component: RefObject<HTMLElement | null>){
    
    const { rootScroll, setCurrentPage } = usePageStore()
    
    useEffect(() => {

        if (!rootScroll.current || !component.current) return
        const root = rootScroll.current

        function checkDistanceToTop(){
            const distanceToTop = component.current?.getBoundingClientRect().top

            if(!distanceToTop) return 
            if (distanceToTop >= -10 && distanceToTop <= 100)
            {
                setCurrentPage(page)
            }
        }

        root.addEventListener("scroll", checkDistanceToTop)

        return () => root.removeEventListener("scroll", checkDistanceToTop)
    }, [rootScroll])
}