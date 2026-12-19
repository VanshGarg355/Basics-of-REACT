import React, { useState } from "react";

function UpdateArray() {
  const [food, setFood] = useState(["apple", "orange", "banana"]);

  function handleAddFood() {
    const newFood = document.getElementById("foodInput").value;
    document.getElementById("foodInput").value = "";
    setFood((foods) => [...food, newFood]);
  }

  function handleRemoveFood(index) {
   setFood(food.filter((_, i) => i !== index));
  }

  return (
    <>
      <div>
        <h1>List of Foods</h1>
        <ul>
          {food.map((food, index) => (
            <li key={index} onClick={()=>handleRemoveFood(index)}>{food}</li>
          ))}
        </ul>
        <input type="text" id="foodInput" placeholder="Enter food name" />
        <button onClick={handleAddFood}>Add Food</button>
      </div>
    </>
  );
}
export default UpdateArray;
