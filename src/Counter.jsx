import React from "react"
import { useCounter } from "./useCounter"
function Counter({is,ic,c}) {
  var [count,inc,dec] = useCounter(is,ic,c) 
  return (
   <div className='border border-2 border-info p-2 m-2'>
    <h1>counter :{count}</h1>
    <button onClick={()=>{inc()}}>Increment</button>
    <button onClick={()=>{dec()}}>Decrement</button>
    </div>
  )
}
export default Counter