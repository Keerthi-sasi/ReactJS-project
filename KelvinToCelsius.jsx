
import React, { useState } from 'react'

function KelvinToCelsius() {

    const [kelvin, setKelvin] = useState("")
    const [result, setResult] = useState("")

    function convert() {
        if (kelvin === "") {
            setResult("Please enter Kelvin value")
            return
        }

        if (Number(kelvin) < 0 || !Number.isFinite(Number(kelvin))) {
            setResult("Enter a valid Kelvin value")
            return
        }

        let celsius = Number(kelvin) - 273.15

        setResult(celsius.toFixed(2) + " °C")
    }

    return (
        <>
        <div>
            <h2 style={{
                color: "#6c3483",
                marginBottom: "25px"
            }}>Kelvin to Celsius Converter</h2>

            <input
                type="number"
                placeholder="Enter Kelvin"
                value={kelvin}
                onChange={(e) => setKelvin(e.target.value)} style={{
                    padding: "12px",
                    width: "90%",
                    border: "1px solid #bb8fce",
                    borderRadius: "5px",
                    fontSize: "16px",
                    outline: "none",
                    marginBottom: "20px",
                    backgroundColor:"#f5eef8"
                }}
            />

            <button onClick={convert}  style={{
                    padding: "10px 25px",
                    backgroundColor: "#239b56",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "15px"
                }}>Convert</button>

            <h3  style={{
                color: "#2874a6",
                marginTop: "25px"
            }}>{result}</h3>
        </div>
        </>
    )
}

export default KelvinToCelsius
