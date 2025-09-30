import { useState } from 'react';
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'; 

function App() {
  const [r, setR] = useState(255);
  const [g, setG] = useState(255);
  const [b, setB] = useState(255);

  function handleButton() {
    document.getElementById("displayValue").innerHTML = r + ", " + g + ", " + b;
    document.getElementById("displayValue").style.backgroundColor = 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function handleRectangle() {
    document.getElementById("displayColor").style.backgroundColor = 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  return (
    <>
      <div className="container">
        <div className="row m-5">
          <div className="col-md-12 p-3" style={{backgroundColor: "white"}} id='displayColor'>
            &nbsp;
          </div>
        </div>
        <p>Dobierz kolor suwakami i zapisz przyciskiem:</p>
        <div className='input-group'>
          <span className='input-group-text'>R</span>
          <input className='form-control' max={255} value={r} type='range' onChange={(e) => {setR(e.target.value); handleRectangle()}} />
          <span className='input-group-text'>{r}</span>
        </div>
        <div className='input-group'>
          <span className='input-group-text'>G</span>
          <input className='form-control' max={255} value={g} type='range' onChange={(e) => {setG(e.target.value); handleRectangle()}} />
          <span className='input-group-text'>{g}</span>
        </div>
        <div className='input-group'>
          <span className='input-group-text'>B</span>
          <input className='form-control' max={255} value={b} type='range' onChange={(e) => {setB(e.target.value); handleRectangle()}} />
          <span className='input-group-text'>{b}</span>
        </div>
        <div className='h-100 d-flex align-items-center justify-content-center m-5'>
          <button className='btn btn-peru' onClick={handleButton}>Pobierz</button>
        </div>
        <div className='h-100 d-flex align-items-center justify-content-center m-5'>
          <div className="col-md-6 p-3" style={{backgroundColor: "white"}} id='displayValue'>
            &nbsp;
          </div>
        </div>
      </div>
    </>
  )
}

export default App
