"use client"

import { My_Context } from '@/app/Context/Authcontext'
import React, { useContext, useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";

function page() {
  let {users}=useContext(My_Context)
  if(!users){
    return <h1 style={{color:"red",fontweight:"bold"}}>Loading....</h1>
  }
  
  return (
    <>
    <section id='userscf'>
    <table className='table-auto' id='contactuserstable'>
    <thead>
    <tr>
    <th>NAME</th>
    <th>PHONE-NUMBER</th>
    <th>EMAIL</th>
    <th>SUBJECT</th>
    <th>MESSAGE</th>
    <th>DELETE</th>
    </tr>
    </thead>
    <tbody>
    {
      users.map((x,y)=>{
        return(
          <tr key={x._id}>
          <td className='usersdatas'>{x.name}</td>
          <td className='usersdatas'>{x.phone}</td>
          <td className='usersdatas'>{x.email}</td>
          <td className='usersdatas'>{x.subject}</td>
          <td className='usersdatas'>{x.message}</td>
          <td className='usersdatas'><button id='deletebtnusers'>Delete Message <MdDelete/></button></td>
          </tr>
        )
      })
    }
    </tbody>
    </table>
    </section>
    </>
  )
}

export default page