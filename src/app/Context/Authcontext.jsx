"use client"

import React, {createContext, useEffect, useState } from 'react'
import api from '../Services/Axiosinstance'

export let My_Context=createContext()
function Authcontext({children}) {

  //USERS ARRAY
  let [users,setUsers]=useState([])
  
  async function Getusers() {
    try{
      let res=await api.get('/get/contactdata')
      setUsers(res.data.Data)
    }
    catch(err){
      console.log(err.response?.data?.message||err.message);
      
    }
  }
  useEffect(()=>{
    Getusers()
  },[])
  
  return (
    <>
    <My_Context.Provider value={{users}}>
    {children}
    </My_Context.Provider>
    </>
  )
}

export default Authcontext