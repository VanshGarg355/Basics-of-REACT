
import React, { useState } from 'react';

function UpdateObject() {

  const [car, setCar] = useState({
    year: 2025,
    make: "ford",
    modal: "mustang"
  });

  function HandleYearChange(event) {
    setCar(c => ({ ...c, year: event.target.value }));
  }

  function HandleMakeChange(event) {
    setCar(c => ({ ...c, make: event.target.value }));
  }

  function HandleModalChange(event) {
    setCar(c => ({ ...c, modal: event.target.value }));
  }

  return (
    <>
      <div>
        <p>Your fav car is: {car.year} {car.make} {car.modal}</p>

        <input type="number" value={car.year} onChange={HandleYearChange} />

        <input type="text" value={car.make} onChange={HandleMakeChange} />

        <input type="text" value={car.modal} onChange={HandleModalChange} />
        <hr></hr>
        <hr></hr>
      </div>
    </>
  );
}

export default UpdateObject;
