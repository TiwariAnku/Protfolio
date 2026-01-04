import { Navbar } from "@/layout/Navbar";
import {Hero} from "@/sections/Hero";
import {About} from "@/sections/About";
import { Projects} from "@/sections/Projects";
import { Exprience } from "@/sections/Exprience";
import { Testimonials  } from "@/sections/Testimonials";
import { Contact } from "./sections/Contact";






function App() {
 

  return <div className="min-h-screen overflow-x-hidden">
    <Navbar />
    <main>
     

      <Hero/>
      <About/>
      <Projects/>
      <Exprience/>
      <Testimonials/>
      <Contact/>
   

    </main>
  </div>
}

export default App
