import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset =()=>{
    setCount(0)
  }

  return (
  
  <>
  
  <h1> Counter App </h1>
  <h2>{count}</h2>

 <button onClick={decrease}>-</button>
 <button onClick={increase}>+</button>
 <button onClick={reset}>Reset</button>

  
  </>)
    
}
export default App;