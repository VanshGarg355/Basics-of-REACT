import React, {useState} from "react";

function ColorPicker(){
const [color, setColor] = useState("#66b5e0");

function HandlecolorChange(e){
    setColor(e.target.value);
}
    return(
        <>
        <div className="color-picker">
        <h1>COLOR PICKER PROGRAM</h1>
<div className="color-display" style={{ backgroundColor: color }}>
    <p>selected color: {color}</p>
</div>
    <lable className="form-label">select color :</lable>
    <input type="color" value={color} onChange={HandlecolorChange} />
        </div>
        </>
    );
}
export default ColorPicker;