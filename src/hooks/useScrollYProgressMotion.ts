import { useScroll, useTransform } from "motion/react"
import type {RefObject } from "react"


type ScrollYMotionProps = {
    ref: RefObject<HTMLElement | null>
}

export const useScrollYProgressMotion = (props: ScrollYMotionProps) => {

    if (!props.ref.current) return
    
    const { scrollYProgress } = useScroll({
        target: props.ref,
        offset: ["start end", "end start"]
    })

    const translateContent = useTransform(scrollYProgress, [0,1], [-200, 200])
    const opacityContent = useTransform(scrollYProgress, [ 0, 0.5], [0, 1])

    return {translateContent, opacityContent}

}