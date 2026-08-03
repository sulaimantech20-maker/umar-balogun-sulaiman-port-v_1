export const goToSection = (id: string) => {
    console.log("clicked")
    document.getElementById(id)?.scrollIntoView({
        behavior: "smooth"
    })
    console.log(document.getElementById(id))
    console.log(id)
}