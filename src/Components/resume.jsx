import Header from "./header"
import Experience from "./experience"
import Education from "./education"
import Skills from "./skills"

function Resume() {
  return (
    <div className="container">
      <Header />
      <Experience />
      <Education />
      <Skills />
    </div>
  )
}

export default Resume