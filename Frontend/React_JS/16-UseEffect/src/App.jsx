import React, { useEffect } from 'react'
import { useState } from 'react'


const App = () => {

  // const [num, setNum] = useState(0);
  // const [num2, setnum2] = useState(100)
  // // useEffect(function(){
  // //   console.log("use effect is running....");
  // // }, []) // Empty array is hare is dependecy 

  // useEffect(function(){
  //   console.log("use effect is running....");
  // }, [num]) // is situaton me ye only num pr depedent hai iski state num ke time hi state change hogi ye num pe dependent hai 
    
  // return (
  //   <div>
  //     <h2> Value of num is {num}</h2>
  //     <h2>value of num 2 is {num2}</h2>
  //     <button onDoubleClick={()=>{
  //       setNum(num+1);
  //     }}
  //     onMouseEnter={()=>{
  //       setnum2(num2 + 1);
  //     }}
  //     >cliclk</button>
  //   </div>
  // )

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChange(){
    console.log("A ki value change ho gyi");
  }

  function bChange(){
    console.log("B ki valure change ho gyi");
  }

  useEffect(function(){
    aChange();
    console.log("UseEffect is running....");
  },[a])
  useEffect(function(){
    bChange();
    console.log("UseEffect is running....");
  },[b])

  return(
    <div>

      <h2> A is {a}</h2>
      <h2> B is {b}</h2>
      <button onClick={()=>{
        setA(a+1)
      }}> Change A </button>
      <button onClick={()=>{
        setB(b+1)
      }}> Change B </button>

    </div>
  )
}

export default App
