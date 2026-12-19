// //useEffect()= React Hook that tells React DO SOME CODE WHEN (pick one):
// //This component re-renders
// //This component mounts
// //The state of a value

// //useEffect(function, [dependencies])

// //1. useEffect(() => {})
// //2. useEffect(() => {}, [])
// // 3. useEffect(() => {}, [value]) // Runs on mount + when value changes

// // USES
// // #1 Event Listeners
// // #2 DOM manipulation
// // #3 Subscriptions (real-time updates)
// // #4 Fetching Data from an API
// // #5 Clean up when a component unmounts

// // Runs after every re-render
// // Runs only on mount



import React, { useState, useEffect } from "react";

function UseEffect() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `My Counter Program ${count}`;
    }, [count]);

    function addCount() {
        setCount(c => c + 1);
    }
     function subCount() {
        setCount(c => c - 1);
    }

    return (
        <>
            <div>
                <p>Count: {count}</p>
                <button onClick={addCount}>Add</button>
                                <button onClick={subCount}>Subtract</button>

            </div>
        </>
    );
}

export default UseEffect;
