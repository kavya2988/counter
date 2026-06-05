import { useState } from "react"

function Counter()
{
const [count,setcount]=useState(0)

let message = ""

  if (count === 0) {
    message = "Minimum limit reached"
  }

  function increment()
  {
setcount(count+1)
  }




  function decrement()
  {

if(count>0)
{
  setcount(count-1)
}

  }





  function reset()
  {
    setcount(0)
  }

  return(
  <div className="container">
      <h1>{count}</h1>
      <h1 id="message">{message}</h1>
      <div className="button">
      
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
      </div>  

    </div>)
    
}




export default Counter