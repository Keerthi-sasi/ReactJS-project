import React, { useState } from 'react'
import "./GramToPavan.css"

function GramToPavan() {

    const [gram, setGram] = useState("")
    const [result, setResult] = useState("")

    function Convert() {

        if (gram === "") {
            setResult("Please enter grams")
            return
        }

        if (Number(gram) < 0) {
            setResult("Enter a valid value")
            return
        }

        setResult((Number(gram) / 8).toFixed(2) + " Pavan")
    }

    function Reset() {
        setGram("")
        setResult("")
    }

    return (
        <>
            <div>
                <h2 className="heading">Gram to Pavan Converter</h2>

                <input type="number" className="gramInput" value={gram} placeholder="Enter grams"
                    onChange={(e) => setGram(e.target.value)}
                />

                <br></br><br></br>

                <button onClick={Convert} className="btn">Convert</button>

                <button onClick={Reset} className="btn">Reset</button>

                <h3>Result: {result} </h3>
            </div>
        </>
    )
}

export default GramToPavan
