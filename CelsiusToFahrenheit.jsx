import React,{useState} from 'react'

function CelsiusToFahrenheit()
{
  const [celsius, setCelsius] = useState("")
  const [result, setResult] = useState("")
  function submit()
  {
    if(celsius==="")
    {
        setResult("Enter the Celsius value");
        return;
    }
    else if(!Number.isFinite(Number(celsius)))
    {
        setResult("Enter the valid celsius value");
        return;
    }
     let fahrenheit = (Number(celsius) * 9 / 5) + 32;
   

        setResult(fahrenheit.toFixed(2) + " °F");
}
    return(
        <>
        <div className="container mt-5">
         <div className="row justify-content-center">
            <div className="col-md-6">
            <div className="card shadow border border-secondary p-5" style={{backgroundColor:"#F2F4F7"}}>
                <h2 className="text-white bg-info rounded p-3">Celsius To Fahrenheit</h2>
                <input type="number" className="form-control p-2 mt-4" placeholder="Enter celsius value" value={celsius}
                 onChange={(e) => setCelsius(e.target.value)}/>
                <button onClick={submit} className="btn btn-secondary d-block mx-auto mt-4">Convert</button>
                <h4 className="text-info mt-4">{result}</h4>
            </div>
         </div>
         </div>
        </div>
        </>
    )
}
export default CelsiusToFahrenheit 
