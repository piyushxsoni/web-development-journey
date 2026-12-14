import { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()

    const copyTask = [...task]; 

    copyTask.push({title,details})

    setTask(copyTask);
    console.log(task);  

    setTitle('');
    setDetails('');
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white overflow-hidden'>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} className='flex gap-4 lg:w-1/2 items-start flex-col p-10 '>
            {/* <div className='flex gap-4 w-1/2 items-start p-10 flex-col '> */}

            {/* First input For Heading*/}
            <h1 className='text-4xl font-bold'>Add Notes</h1>

            <input 
            type="text" 
            placeholder='Enter Notes Heading' 
            className='px-5 w-full font-medium py-2 outline-none border-2 rounded'
            value={title}
            onChange={(e)=>{
              setTitle(e.target.value);
            }}
            />
           {/* Detaild Bala Input */}
            <textarea type="text"
            className='px-5 w-full h-32 font-medium py-2 outline-none border-2 rounde'
            placeholder='Write Details'

            value={details}
            onChange={(e)=>{
              setDetails(e.target.value);
            }}
            />

            <button className='bg-white w-full active:bg-gray-300 font-medium outline-none text-black px-5 py-2 rounded'>Add Note</button>
             
            {/* </div> */}
            {/* <img className='h-52 rotate-y-180' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small_2x/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" /> */}
        </form>
        <div className='lg:w-1/2 lg:border-l-2 px-10 py-10' >

          <h1 className='text-4xl font-bold'>Recent Notes</h1>
          <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-auto'>
            {task.map(function(elem, idx){

              return <div key={idx} className=" relative h-52 w-40 bg-cover rounded-xl text-black py-8 px-6 bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')]">
                <h2  className='absolute top-4 right-3 bg-red-500 rounded-full text-xs cursor-pointer'>
                  <X onClick={()=>deleteNote(idx)}size={16} strokeWidth={2.75}/>
                </h2>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-semibold text-gray-600'>{elem.details}</p>
              </div>
            })}
           
          </div>
        </div>
    </div>
  )
}

export default App
