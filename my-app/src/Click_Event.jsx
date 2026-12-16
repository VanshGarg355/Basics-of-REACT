// click eventI= An interaction when a user clicks on a specific element. We can respond to clicks by passing a callback to the onClick event handler.
function Click_Event() {
// const HandleClick = () => console.log("oops!");
// const HandleClick2= (name) => () => console.log(`${name} Stop Clicking me`);
//  return (
//     <button onClick={HandleClick2("bro")}>Click Me </button>
//  );
// const count =0;
// const HandleClick=()=> {
//     if(count<5){
//         count++;
//          console.log("clicked");
//     }
//     else 
//         console.log("stop clicking me");
// }
// return (
//     <button onClick={HandleClick}>Click Me </button>
// );

const handleClick = (e) => e.target.style.backgroundColor = "red";

return (<>
    <button onDoubleClick={handleClick}>Click Me</button>
    <hr></hr>
    </>
  );
}

export default Click_Event; 