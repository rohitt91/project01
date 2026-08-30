import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import axios from 'axios'
import Card from './Card';



const Pages = () => {
const [num , setNum]= useState([]);

const [index , setRoy]=useState(1)


const getData=async ()=>{
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`);
  setNum(response.data)
 
}

useEffect(function (){
  getData()
}, [index])


let print = <h3 className='text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
  <div className='w-10 h-10 border-4 border-gray-600 border-t-amber-400 rounded-full animate-spin'></div>
  </h3>
if(num.length>0){
  print = num.map((elem,idx)=>{

    return <div key={idx}>
    <Card elem={elem}/>
    </div>

  })
}




  return (
    <div className='overflow-auto h-screen p-4 bg-black text-white'>
      <NavBar />
      {/* <button onClick={getData} className='px-5 py-2 bg-green-400 '>GetData !</button> */}
      <div className='flex flex-wrap gap-5 p-2'>
        {print}
      </div>

      <div className='flex justify-center items-center p-4 gap-5'>
        <button onClick={()=>{
          if(index > 1){
            setRoy(index - 1)
          setNum([])
          }
        }} className='bg-amber-400 text-black rounded px-4 py-2 text-sm cursor-pointer font-semibold active:scale-95'>Prev</button>

        <h1>Page {index} </h1>

        <button onClick={()=>{          
            setRoy(index +  1)
          setNum([])
          
        }} className='bg-amber-400 text-black rounded px-4 py-2 text-sm cursor-pointer font-semibold active:scale-95'>Next</button>
      </div>

    </div>
  )
}

export default Pages

