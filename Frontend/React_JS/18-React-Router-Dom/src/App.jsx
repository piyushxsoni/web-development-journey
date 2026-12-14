import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import  About  from "./pages/About"
import Contect from "./pages/Contect"
import Navbar from "./Components/Navbar"
import Product from "./pages/product"

const App = () => {
  return (
    <div>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contect' element={<Contect />}/>
        <Route path='/product' element={<Product />}/>
      </Routes>
    </div>
  );
};

export default App
 