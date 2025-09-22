import Counter from "./counter"
import { useCounter } from "./useCounter"

function App() {
  return (
    <div className="border border-2 border-info p-2 m-2 vh-100">
     <h1>App component</h1>
   
     <Counter c={1} ic={10} is={5}></Counter>
     <Counter c={2} ic={20} is={10}> </Counter>

    </div>
  )
}

export default App
