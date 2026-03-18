import React from 'react'

const Link = ({name}) => {
  return (
    
        
        <li className='mr-10 '>
            <a href={name.url}>{name.name}</a>
            </li>
    
    
  )
}

export default Link