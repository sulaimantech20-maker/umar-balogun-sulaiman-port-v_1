import { useEffect } from "react";

export function useConsoleLog<T>(depedentValue: T){
    useEffect(() => {console.log(depedentValue)}, [depedentValue])
}