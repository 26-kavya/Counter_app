import React, { useEffect, useState } from 'react'

function Effect() {
    //State Variable
    const[name, setName] =useState('');

    useEffect( () =>{
        const saved =localStorage.getItem('name'); 
        if(saved) setName(saved);

    },[] 
  );

    const handleChange = (e) => {
        setName(e.target.value);
        // For storing in local storage web browser
        localStorage.setName('name',e.target.value);
    }
  return (
    <div>
      <input type='text' placeholder='Enter Your name' value={name} onChange={handleChange}  />
      <p>Hello,{name ||'Stranger'}</p>
    </div>
  )
}


// input is taking the input while typing a letter onchange calls
// useeffect --> store and render again display the same value 
export default Effect
