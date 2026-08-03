import RootLayout from "./layouts/RootLayout"
import { About } from "./pages/About"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import Resume from "./pages/Resume"


function App() {
  return (
    <RootLayout> 
      <Home />
      <About />
      <Resume />
      <Projects />
      <Contact />
    </RootLayout>
  )
}

export default App
