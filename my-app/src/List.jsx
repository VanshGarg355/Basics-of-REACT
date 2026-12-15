// function List() {
//   const fruits = [
//     { name: "Apple", calories: 52 },
//     { name: "Banana", calories: 89 },
//     { name: "Mango", calories: 135 },
//     { name: "Orange", calories: 47 },
//     { name: "Coconut", calories: 354 },
//     { name: "Grapes", calories: 67 },
//   ];

//   //fruits.sort((a, b) => a.name.localeCompare(b.name));
//   //  fruits.sort((a, b) => b.name.localeCompare(a.name)); Reverse order
//   fruits.sort((a, b) => a.calories - b.calories); // Sort by calories in ascending order 
//   //fruits.sort((a, b) => b.calories - a.calories); reverse order

// //const LowCalorieFruit = fruits.filter((fruit) => fruit.calories < 100);
// const HighCalorieFruit = fruits.filter((fruit) => fruit.calories > 100);



//   const fruitList = HighCalorieFruit.map((fruit , index) => (
//     <li key={index}>
//       {fruit.name} (<b>{fruit.calories}</b> calories)
//     </li>
//   ));

//   return (
//     <>
//       <hr></hr>
//       <b>RENDER LIST</b>
//       <ul>{fruitList}</ul>
//       <ol>{fruitList}</ol>
//       <hr></hr>
//     </>
//   );
// }
// export default List;


function List(props) {

   const items = props.items;
   const calories = props.calories;

   const itemList = items.map((item, index) => (
     <li key={index}>
       {item.name} (<b>{item.calories}</b> calories)
     </li>
   ));

   return (
     <>
       <hr></hr>
       <b className="list-category">RENDER LIST OF {calories}</b>
       <ul className="list-items">{itemList}</ul>
       <ol className="list-items">{itemList}</ol>
       <hr></hr>
     </>
   ); 
}
export default List;
