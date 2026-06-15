import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import Menu from "./Menu";

export default function RestaurantUpdate(){
    const {id}=useParams();
    const navigate=useNavigate();
    useEffect(()=>{
        console.log(id)
        getrestaurantdata();
    },[])
    const[name,setname]=useState('');
    const[address,setaddress]=useState('');
    const[rating,setrating]=useState('');
    const[email,setemail]=useState('');
    const url = 'http://localhost:3000/restaurant/'+id;
    const getrestaurantdata = async () => {
        let res = await fetch(url);
        res = await res.json();
        setname(res.name);
        setaddress(res.address);
        setrating(res.rating);
        setemail(res.email);
    }
    const updatedata=async()=>{
        let res=await fetch(url,{
            headers:{
                "content-type":"application/json"
            },method:'Put',body:JSON.stringify({name,address,rating,email})
        })
        res=await res.json()
        if(res){
            alert("data updated")
            navigate('/list')
        }else{
            alert("error occured")
        }
    }
    return(
        <>
        <Menu/>
        <div>
            <h2>Restaurant Update</h2>
            <div>
                <input type="text" placeholder="enter name"    value={name} onChange={(event)=>setname(event.target.value)}/><br/>
                <input type="text" placeholder="enter address" value={address} onChange={(event)=>setaddress(event.target.value)}/><br/>
                <input type="text" placeholder="enter rating"  value={rating} onChange={(event)=>setrating(event.target.value)}/><br/>
                <input type="text" placeholder="enter email"   value={email} onChange={(event)=>setemail(event.target.value)}/><br/>
                <Button variant="primary" onClick={updatedata}>Update restaurant</Button>
            </div>
        </div>
        </>
    )
}