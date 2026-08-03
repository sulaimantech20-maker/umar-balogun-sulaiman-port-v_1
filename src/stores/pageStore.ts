import {create} from "zustand"

type usePageStoreProps = {
    currentPage: string
    setCurrentPage: (page: string) => void
}


export const usePageStore = create<usePageStoreProps>((set) => ({
    currentPage: "home",
    setCurrentPage: (page) => set({currentPage: page})
}))