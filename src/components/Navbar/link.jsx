import React from 'react'

const Link = ({name}) => {
  return (
    
        
        <li className='mr-10 p-2 hover:text-amber-500  text-2xl'>
            <a href={name.url}>{name.name}</a>
            </li>
    
    
  )
}

export default Link