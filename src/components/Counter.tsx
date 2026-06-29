import  {useState } from 'react';

const Counter = () => {

    const [count, setCount ] = useState(0);

     function Increment () {
       setCount((prev) => prev + 1);
     }

     function Decrement (){
        setCount((prev)=> prev - 1);
     }

     function Reset (){
        setCount(0);
     }
    return (
      <>
        <h2> Counter: {count} </h2>
        <button onClick={Increment}>+</button>
        <button onClick={Decrement}>-</button>
        <button onClick={Reset}>Reset</button>
      </>
    );
}

export default Counter;
