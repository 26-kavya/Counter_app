
import React, { useState } from 'react';
import myImage from '../images/WP16684-a_5.webp';

function Counter() {
  const [count, setCount] = useState(2);

  return (
    <>
      <div className="card mb-3" style={{ maxWidth: '950px' }}>
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={myImage}
              className="img-fluid rounded-start"
              alt="Pen"
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h5 className="card-title">
                Montblanc: The Pinnacle of Luxury and Craftsmanship.
              </h5>
              <p className="card-text">
                The new StarWalker is about walking amid the stars. It's about
                exploring the cosmos and foreign galaxies.
              </p>
              <p className="card-text">
                <small className="text-body-secondary">Ident No. MB132509</small>
              </p>
               <div style={{display:'flex'}}>
        {/* <h1>Count: {count}</h1> */}
        <button onClick={() => setCount(count + 1)}>+</button>
        <form>
          <input
            type="number"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))} style={{width:'50px'}}
          />
        </form>
        <button onClick={() => {
          if (count > 0) {
            setCount(count - 1);
          }
        }}>-</button>
      </div>
            </div>
          </div>
        </div>
      </div>

     
    </>
  );
}

export default Counter;

