function List() {
  const fruits = [
    { name: "Apple", calories: 52 },
    { name: "Banana", calories: 89 },
    { name: "Mango", calories: 135 },
    { name: "Orange", calories: 47 },
    { name: "Coconut", calories: 354 },
    { name: "Grapes", calories: 67 },
  ];

  //fruits.sort((a, b) => a.name.localeCompare(b.name));
  //  fruits.sort((a, b) => b.name.localeCompare(a.name)); Reverse order
  fruits.sort((a, b) => a.calories - b.calories); // Sort by calories in ascending order 
  //fruits.sort((a, b) => b.calories - a.calories); reverse order


  const fruitList = fruits.map((fruit, index) => (
    <li key={index}>
      {fruit.name} (<b>{fruit.calories}</b> calories)
    </li>
  ));

  return (
    <>
      <hr></hr>
      <ul>{fruitList}</ul>
      <ol>{fruitList}</ol>
      <hr></hr>
    </>
  );
}
export default List;
