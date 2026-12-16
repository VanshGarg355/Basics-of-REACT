// React hook = Special function that allows functional components to use React features without writing class components (React v16.8)
// (useState, useEffect, useContext, useReducer, useCallback, and more ..)

// useState() = A React hook that allows the creation of a stateful variable AND a setter function to update its value in the Virtual DOM.
// [name, setName]


import React, { useState } from "react";

function MyComponent() {
  // useState creates a state variable and its setter function
  const [name, setName] = useState("John Doe");
const [age, setAge] = useState(25);
  // Function to update the name
  const updateName = () => {
    setName("Spongebob");
  };

const IncrementAge = () => {
    setAge(age + 1);
  };
  const DecrementAge = () => {
    setAge(age - 1);
  }

  return (
    <div>
      <p>Name: {name}</p>
      <button onClick={updateName}>Set Name</button>
      <p>Age: {age}</p>
      <button onClick={IncrementAge}>Increment Age</button>
      <button onClick={DecrementAge}>Decrement Age</button>
    </div>
  );
}

export default MyComponent;
