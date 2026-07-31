import type {JSX} from "react"
import { Outlet } from "react-router"

export default function RootLayout(): JSX.Element{
    return <div className="h-dvh w-vw max-w-vw min-h-dvh overflow-y-auto">
        <Outlet />
    </div>
}