import React, { createContext, useContext } from "react"

const ThemeContext = createContext()

function ChildComponent() {
  const theme = useContext(ThemeContext)

  return (
    <div>
      <h2>Current Theme: {theme}</h2>
    </div>
  )
}

function Practical() {
  return (
    <ThemeContext.Provider value="Dark Mode">
      <div>
        <h1>React Context API Practical</h1>
        <ChildComponent />
      </div>
    </ThemeContext.Provider>
  )
}

export default Practical
