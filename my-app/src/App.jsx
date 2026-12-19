
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Food from "./Food.jsx";
import Card from "./Card.jsx";
import Student from "./Props.jsx";
import List from "./List.jsx";
import "./Click_Event.jsx";
import Click_Event from "./Click_Event.jsx";
import React_Hook from "./React_Hook.jsx";
import OnChange from "./OnChange.jsx";
import ColorPicker from "./Color-Picker.jsx";
import UpdaterFunction from "./Updater_fxn.jsx";
import UpdateObject from "./Update_Object.jsx";
import UpdateArray from "./Update_array.jsx";
import ToDoList from "./TO_DO_LIST.jsx";
import UseEffect from "./UseEffect.jsx";
function App() {

const fruits = [
  { name: "Apple", calories: 52 },
  { name: "Banana", calories: 89 },
  { name: "Mango", calories: 135 },
  { name: "Orange", calories: 47 },
  { name: "Coconut", calories: 354 },
  { name: "Grapes", calories: 67 },
];
const Vegetables = [
  { name: "Carrot", calories: 41 },
  { name: "Broccoli", calories: 55 }, 
  { name: "Spinach", calories: 23 },
  { name: "Cauliflower", calories: 25 },
  { name: "Cabbage", calories: 25 },
  { name: "Tomato", calories: 18 },
];


  return (
    <>
      <Header />
      <Card />
      <Food />

      <Student name="John" age={20} isStudent={true} />
      <Student name="Vansh" age={18} isStudent={true} />
      <Student name="Jane" age={20} isStudent={false} />
      <Student/>



 
       <List items={fruits} calories="Fruits" />
       <List items={Vegetables} calories="Vegetables" />



       <Click_Event />


       <React_Hook />

       <OnChange />

       <ColorPicker />

       <UpdaterFunction />

       <UpdateObject/>

       <UpdateArray/>

       <ToDoList/>

<UseEffect />
      <Footer />
    </>
  );
}

export default App;
