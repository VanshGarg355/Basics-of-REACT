// updater function = A function passed as an argument to setState() usually ex. setYear(year + 1) Allow for safe updates based on the previous state Used with multiple state updates and asynchronous functions Good practice to use updater functions

import react, {useState} from 'react';

function UpdaterFunction(){
const [count , setCount] = useState(0);
function incrementCount(){
    setCount(count + 1);
}   
function decrementCount(){
    setCount(count - 1);
}
function reset(){
    setCount(0);
}
 return(<>
 <p>Count: {count}</p>
 <button onClick={decrementCount}>Decrement</button>
  <button onClick={reset}>Reset</button>
 <button onClick={incrementCount}>Increment</button>

 </>
 );
}
export default UpdaterFunction;