import React, { useState } from 'react'

const App = () => {


  const [num, setNum] = useState({user : "Sarthak", age : 23}) 

  const btnClicked = () =>{
    setNum(prev=>({...prev, age:50}))
    // const newNum = {...num};
    // newNum.user = "Piyush"
    // newNum.age = 29;
    // setNum(newNum);

    // setNum(num+1); || setNum(prev => (prev+1));

  }

  return (
    <div>
      <h1>{num.user},{num.age}</h1>
        <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App
