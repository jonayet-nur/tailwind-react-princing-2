import React, { useState } from 'react'
import Link from './link';
import { Menu, X } from 'lucide-react';
const navLinks = [
  {
    id: 1,
    name: "Home",
    url: "/home"
  },
  {
    id: 2,
    name: "About",
    url: "/about"
  },
  {
    id: 3,
    name: "Services",
    url: "/services"
  },
  {
    id: 4,
    name: "Blog",
    url: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    url: "/contact"
  }
];
 const Navbar = () => {
    const [open,setOpen]=useState(false)
    const links =   navLinks.map(route => <Link key = {route.id} name = {route}></Link>)
  return (
    // 1st way 
//    <ul className='flex justify-center items-center mt-8'>
//     {
//         navLinks.map(routes =><li className='mr-10'><a href={routes.url}>{routes.name}</a></li>)
//     }
//    </ul>
<nav className='flex justify-between items-center mx-5 mt-4'>
    <span className='flex items-center' onClick={()=>setOpen(!open)}>
        {
            open?<X className='md:hidden '></X>:<Menu className='md:hidden'></Menu>
        }
        
       <ul className={`md:hidden absolute ${open ? 'top-16':'-top-60'} duration-1000 bg-amber-100`}>
        {links}
       </ul>
    <h3 className='ml-5 text-2xl '>My navbar</h3>
    </span>
   <ul className=' md:flex hidden'> 
    {
      links
    }
    
   </ul>
   <button className='btn btn-soft btn-secondary'>Sign in</button>
</nav>
  )
}
export default Navbar
