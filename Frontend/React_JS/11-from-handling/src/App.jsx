import React from 'react'

const App = () => {

  const  submitHandler = (e) =>{
    e.preventDefault()
    console.log('Form Submitted');
  }
  return (
    <div>
      <form >
          <input type="text" placeholder='Enter Your Name'/>
          <button onClick={(e) => {
        submitHandler(e)
      }}>Submit</button>
      </form>
    </div>
  )
}

export default App
