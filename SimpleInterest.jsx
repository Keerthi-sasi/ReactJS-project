
import React, { useState } from "react";
import "./SimpleInterest.css";

function SimpleInterest() {

    const [principal, setPrincipal] = useState("");
    const [rate, setRate] = useState("");
    const [time, setTime] = useState("");
    const [interest, setInterest] = useState(null);
    const [error, setError] = useState("")

    const calculateInterest = () => {
        const p = Number(principal);
        const r = Number(rate);
        const t = Number(time);
        if(principal===""||rate===""||time==""||p<=0||r<=0||t<=0)
        {
            setError("Please Enter the Valid Principal, Rate and Time");
            setInterest(null);
            return;
        }
        const result = (principal * rate * time) / 100;
        setInterest(result);
        setError("");
    };

    return (
        <div className="container">
            <div className="calculator">
                <h2>Simple Interest Calculator</h2>

                <label>Principal Amount</label>
                <input
                    type="number"
                    value={principal}
                    onChange={(e) => setPrincipal(e.target.value)}
                    placeholder="Enter principal amount"
                />

                <label>Rate of Interest (%)</label>
                <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    placeholder="Enter interest rate"
                />

                <label>Time (Years)</label>
                <input
                    type="number"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="Enter time in years"
                />

                <button onClick={calculateInterest}>
                    Calculate Interest
                </button>

                
                {error && <p className="error">{error}</p>}

                {interest !== null && (
                    <h3>Simple Interest: ₹{interest.toFixed(2)}</h3>
                )}

            </div>
        </div>
    );
}

export default SimpleInterest;

   