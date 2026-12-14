
import { useState } from 'react'

const App = () => {


  const [title, setTitle] = useState('')

  const submitHandler = (e) =>{
    e.preventDefault()
    console.log('From Submitted by', title);
    setTitle('') // Two-way-binding
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e);
      }}>
        <input 
        type="text" 
        placeholder='Enter Your Name'
        value={title}
        onChange={(e)=>{
          // console.log(e.target.value);
          setTitle(e.target.value); // two way binding
          

        }}    
        />
        <br />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
