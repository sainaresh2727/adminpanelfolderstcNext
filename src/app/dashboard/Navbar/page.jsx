"use client"

import { useState } from "react"

export default function Navbar(){
    let [time,settime]=useState("")

    setInterval(() => {
        let Time=new Date()
        settime(Time.toLocaleTimeString())
    }, 1000);

    return(
        <>
        <div id="navbar">
        <h1>Rankraze Uk Admin Panel</h1>
        <h1>Welcome Admin</h1>
        <h1>{time}</h1>
        </div>
        </>
    )
}