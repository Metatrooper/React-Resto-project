import { Navigate, useNavigate } from "react-router-dom"

export default function Protected({children}){

   const isloggedin=localStorage.getItem('login')
   if(!isloggedin){
    return(
        <>
        
        <Navigate to='/login' replace/>
        </>
    )
   }
   return children
}