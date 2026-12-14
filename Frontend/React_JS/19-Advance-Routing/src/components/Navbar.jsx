import { Link, Outlet } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex py-4 items-center px-8 bg-cyan-900 justify-between'>
      <h2 className='text-2xl font-bold'>Sheryians</h2>
      <div className='flex gap-10'>
        <Link className='text-lg font-medium'>Home</Link>
        <Link className='text-lg font-medium'>About</Link>
        <Link className='text-lg font-medium'>Product</Link> 
        <Link className='text-lg font-medium'>Contect</Link> 
      </div>
      <Outlet/>
    </div>
  )
}

export default Navbar
