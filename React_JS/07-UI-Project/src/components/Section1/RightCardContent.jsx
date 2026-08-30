    const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-7 flex flex-col justify-between'>
        <h2 className="bg-white text-xl font-bold rounded-full h-10 w-10 flex justify-center items-center">{props.id}</h2>
        <div>
            <p className="text-shadow-2xs  text-lg leading-relaxed text-white mb-14">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis pariatur obcaecati ducimus qui, repellat perferendis!</p>
            <div className="flex justify-between">
                <button style={{backgroundColor:props.color}} className=" text-white font font-medium px-7 py-1 rounded-full ">{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=" text-white font font-medium px-3 py-1 rounded-full "><i class="ri-arrow-right-line"></i></button>
            </div>
        </div>
    </div>
  )
} 

export default RightCardContent
