import Link from 'next/link'
import React from 'react'
import Rankrazelogo from '../../../../public/Images/rankraze-logo.avif'
import Image from 'next/image'
import { FaHome } from "react-icons/fa";
import { FaUserShield } from "react-icons/fa";
import { LuClipboardPenLine } from "react-icons/lu";
import { IoSettings } from "react-icons/io5";
import { MdOutlineLeaderboard } from "react-icons/md";
import { FaRegMessage } from "react-icons/fa6";

function Sidebar() {
  return (
    <>
    <div id='sidebarparent'>

    <div id='dashboardname'>
    {/* <Image src={Rankrazelogo} alt='rankraze-logo' height={0} width={0} style={{margin:"auto 0px"}} /> */}
    <h1>Admin Suit</h1>
    </div>

    <ul id='sidelinks'>
    <Link href='/' className='linkssidebar'><FaHome className='linkicon'/>Dashboard</Link>
    
    <Link href='/dashboard/Users' className='linkssidebar'><FaUserShield className='linkicon' /> Users</Link>
    
    <Link href='/dashboard/Blog' className='linkssidebar'><LuClipboardPenLine className='linkicon' /> Blogs</Link>
    
    <Link href='' className='linkssidebar'><IoSettings className='linkicon'/>Settings</Link>
    
   <Link href='' className='linkssidebar'><FaRegMessage className='linkicon'/>Messages</Link>
   <Link href='' className='linkssidebar'><MdOutlineLeaderboard  className='linkicon'/>Leads</Link>
    </ul>
    </div>
    </>
  )
}

export default Sidebar