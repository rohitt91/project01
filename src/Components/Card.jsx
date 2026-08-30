import React from 'react'

const Card = (props) => {
  
  return (
    <div>
       <a href={props.elem.url} target="_blank" rel="noreferrer">
        <div className='h-40 w-42 bg-black overflow-hidden rounded-xl'>
      <img className='h-full object-cover w-full ' src={props.elem.download_url} alt="" />
  </div>
      <p className='font-bold text-lg'>{props.elem.author}</p>
      </a>
    </div>
  )
}

export default Card
