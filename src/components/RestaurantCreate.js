import { useEffect, useState } from "react"
import { Button } from "react-bootstrap";
import Menu from "./Menu";

export default function RestaurantCreate(){
    const[name,setname]=useState('');
    const[address,setaddress]=useState('');
    const[rating,setrating]=useState('');
    const[email,setemail]=useState('');
    const url = 'http://localhost:3000/restaurant';
    const adddata=async()=>{
        let res=await fetch(url,{
            headers:{
                "content-type":"application/json"
            },method:'Post',body:JSON.stringify({name,address,rating,email})
        })
        res=await res.json()
        if(res){
            alert("data added")
        }else{
            alert("error occured")
        }
    }
    return(
        <>
        <Menu/>
        <div>
            <h2>Add New Restaurant Details</h2>
            <div className="center-div">
                <input type="text" placeholder="enter name" onChange={(event)=>setname(event.target.value)}/><br/>
                <input type="text" placeholder="enter address" onChange={(event)=>setaddress(event.target.value)}/><br/>
                <input type="text" placeholder="enter rating" onChange={(event)=>setrating(event.target.value)}/><br/>
                <input type="text" placeholder="enter email" onChange={(event)=>setemail(event.target.value)}/><br/>
                <Button variant="primary" onClick={adddata}>Add restaurant</Button>
            </div>
        </div>
        </>
    )
}