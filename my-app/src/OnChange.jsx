import React, {useState} from "react";

function OnChange(){
     
    const [name,setName] = useState("Plz Thype Your Name");
const [quantity, setQuantity] = useState(0);
function handleChange(e){
    setName(e.target.value);
}

function handleQuantityChange(e){
    setQuantity(e.target.value);
}



    return(
        <>
        <div className="onchange">
            <hr></hr>
            <h1>OnChange Event</h1>
            <input type="text" placeholder="Enter your name" onChange={handleChange } />
            <p>Your name is: {name}</p>
            <input type="number" placeholder="Enter quantity" onChange={handleQuantityChange} />
            <p>Quantity: {quantity}</p>
            <hr></hr>
            <hr></hr>
        </div>
        </>
    )
}
export default OnChange;