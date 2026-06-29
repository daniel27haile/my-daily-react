import { useState } from 'react';


export default function Counter2(){

    const [ count, setCount ] = useState(0);

     const increment = ()=> {
     setCount((prev)=> (prev + 1));
     }

     const decrement = () => {
        setCount((prev)=> (prev - 1));
     }

     const reset = ()=> {
        setCount(0);
     }
    return (
      <>
        <h2> Counter from Counter 2: {count}</h2>

        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
      </>
    );
}
