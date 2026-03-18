import React from 'react'
import Link from './link';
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
  return (
    // 1st way 
//    <ul className='flex justify-center items-center mt-8'>
//     {
//         navLinks.map(routes =><li className='mr-10'><a href={routes.url}>{routes.name}</a></li>)
//     }
//    </ul>
<nav>
   <ul className='flex justify-center items-center'> 
    {
        navLinks.map(route => <Link key = {route.id} name = {route}></Link>)
    }
   </ul>
</nav>
  )
}
export default Navbar
