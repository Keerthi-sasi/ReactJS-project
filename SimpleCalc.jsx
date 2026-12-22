
import React, { useState } from 'react'
import "./SimpleCalc.css"

function SimpleCalc() {

    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")
    const [result, setResult] = useState("")

    function addition() {
        setResult(Number(num1) + Number(num2))
    }

    function Subtraction() {
        setResult(Number(num1) - Number(num2))
    }

    function Multiplication() {
        setResult(Number(num1) * Number(num2))
    }

    function Division() {
        if (Number(num2) === 0) {
            setResult("Cannot divide by zero")
        }
        else {
            setResult(Number(num1) / Number(num2))
        }
    }

    function Power() {
        setResult(Number(num1) ** Number(num2))
    }

    function Reset() {
        setNum1("")
        setNum2("")
        setResult("")
    }

    return (
        <>
            <div className="CalcDiv">
                <h2 className="CalcHeading">Simple Calculator</h2>
                <input type="number" className="num1" value={num1} placeholder='Enter a First Number'
                    onChange={(e) => setNum1(e.target.value)} />
                <br></br>
                <input type="number" className="num1" value={num2} placeholder='Enter a Second Number'
                    onChange={(e) => setNum2(e.target.value)} />
                <br></br>
                <button onClick={addition} className="bn">Add +</button>
                <button onClick={Subtraction} className="bn">Sub -</button>
                <button onClick={Multiplication} className="bn">Mul *</button>
                <button onClick={Division} className="bn">Div /</button>
                <button onClick={Power} className="bn">Pow ^</button>

                <h3 className="CalcResult">Result: {result}</h3>

                <button onClick={Reset} style={{color:"darkblue",backgroundColor:"gold",cursor:"pointer"}}>Reset</button>
            </div>
        </>
    )
}

export default SimpleCalc

