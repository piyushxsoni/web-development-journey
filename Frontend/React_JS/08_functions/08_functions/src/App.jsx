const App = () => {

  // function inputChanging(val){
  //     console.log(val);
  // }

  const pageScrolling = () =>{
    console.log('page scrolling....'); 
  }
  return (
    // <div>
    //   {/* <input onChange={function(elem){
    //     inputChanging(elem.target.value);
    //   }} type="text" placeholder="Enter Name" /> */}
    // </div>

    // <div>
    //   <div onMouseDownCapture={(elem)=>{
    //     console.log(elem.clientX);
    //   }} 
    //   className='box'
    //   >
    //   </div>
    // </div>

    
    <div onWheel={pageScrolling}>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App
