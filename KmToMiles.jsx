
import React,{useState} from 'react';

function KmToMiles()
{
    const [km , setKm] = useState("")
    const [result , setResult] = useState("")
    function submit()
    {
        if(km==="")
        {
            setResult("Enter the Kilometer value");
            return;
        }
        if (Number(km) < 0 || !Number.isFinite(Number(km))) {
            setResult("Enter a valid KM value")
            return;
        }
        let miles = Number(km) * 0.621371;
        setResult(miles.toFixed(2) + " Miles");


    }
    return(
        <>
        <div className="container mt-5" >
             <div className="row justify-content-center" >
            <div className="col-md-6">
                <div className="card shadow p-4" style={{backgroundColor:"beige"}}>
        <h2 className=" text-success p-2">KM to Miles Converter</h2>
        <input type="number" className="form-control mt-4 w-50 d-block mx-auto" value={km} placeholder="Enter KiloMeter" onChange={(e) => setKm(e.target.value)}/>
        <button onClick={submit} className="btn btn-success mt-4 d-block mx-auto">Convert</button>
        <h5 className=" text-success mt-4 ">{result}</h5>
        </div>
        </div>
        </div>
        </div>
        </>
    )
    
}
export default KmToMiles