import type {JSX} from "react"
import { Outlet } from "react-router"
import Header from "../components/Header"

export default function RootLayout(): JSX.Element{
    return <div className="h-dvh w-vw max-w-vw min-h-dvh overflow-y-auto">
        <Header />
        <Outlet />
    </div>
}