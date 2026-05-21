import Link from "next/link"
import Sidebar from "./Sidebar/page"
import Navbar from "./Navbar/page"

export default function Dashboardlayout({children}){
    return(
        <>
        <div className="flex gap-0" id="maindashboardlayout">
    
        <aside id="asideparent" >
        <Sidebar/>
        </aside>
        
        <main className="flex-1" id="maincontent" style={{display:"flex",flexDirection:"column",gap:"8px"}}>
        <Navbar/>
        {children}
        </main>
        
        </div>
        </>
    )
}