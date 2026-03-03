import { useState } from "react"
import React from "react";
import './App.css'
function App() {
  const [color, setColor] = useState('lavender');

  const settingTheColor = (col) => {
    setColor(col);
  }

  return (
     <>
        {/* <div className="main" style={{backgroundColor : color}}>
          <div className="coldiv">
            <button onClick={() => {setColor("red")}}>Red</button>
            <button onClick={() => {setColor("blue")}}>Blue</button>
            <button onClick={() => {setColor("green")}}>Green</button>
            <button onClick={() => {setColor("salmon")}}>Salmon</button>
            <button onClick={() => {setColor("purple")}}>purple</button>
          </div>
        </div> */}
        <div className="main" style={{backgroundColor : color}}>
          <div className="coldiv">
            <button onClick={() => settingTheColor("red")}>Red</button>
            <button onClick={() => settingTheColor("blue")}>Blue</button>
            <button onClick={() => settingTheColor("green")}>Green</button>
            <button onClick={() => settingTheColor("salmon")}>Salmon</button>
            <button onClick={() => settingTheColor("purple")}>purple</button>
          </div>
        </div>
     </>
  )
}

export default App;
