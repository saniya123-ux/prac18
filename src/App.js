import {use,useState} from 'react';

function App() {

  const [num1,setNum1] = useState(0);
  const [num2,setNum2] = useState(0);
  const [sum,setSum] = useState(0);
  const [sub,setSub] = useState(0);

  const add = () =>{
    const a = parseInt(num1)
    const b = parseInt(num2)
    setSum(a+b)
  }

  const subtract = () =>{
    const a = parseInt(num1)
    const b = parseInt(num2)
    setSub(a-b)
  }

return(

    <div>
      <h2>Addition of Numbers</h2>
      Enter Number 1:
      <input type='number' value={num1} onChange={(e) =>setNum1(e.target.value)}></input><br/>
      Enter Number 2:
      <input type='number' value={num2} onChange={(e) =>setNum2(e.target.value)}></input><br/>
      <button onClick={add}>Addition</button>
      <h2>Sum= {sum}</h2>
      <button onClick={subtract}>Subtraction</button>
      <h2>Sub= {sub}</h2>

      </div>
  );

}

export default App;