function Food() {

const food1= "banana";
const food2= "apple";
const food3= "orange";
  return (
    <ul>
        <li>Food Items:</li>
        <li>{food1}</li>
        <li>{food2}</li>
        <li>{food3.toUpperCase()}</li>
    </ul>
     
  );
}

export default Food;