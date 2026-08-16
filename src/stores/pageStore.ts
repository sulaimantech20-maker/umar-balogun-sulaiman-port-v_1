import type { RefObject } from "react"
import {create} from "zustand"

type usePageStoreProps = {
    currentPage: string
    rootScroll: RefObject<HTMLElement | null>
    setCurrentPage: (page: string) => void
    setRootScroll: (scrollContainer: RefObject<HTMLElement | null>) => void
}


export const usePageStore = create<usePageStoreProps>((set) => ({
    currentPage: "home",
    rootScroll: {current: null },
    setCurrentPage: (page) => set((state) => ({currentPage: page  !== state.currentPage ? page : state.currentPage})),
    setRootScroll: (scrollContainer) => set({rootScroll: scrollContainer})
}))