import { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Menu from "./Menu";
export default function Login() {
const navigate=useNavigate()
const [username,setusername]=useState('')
const [password,setpassword]=useState('')
const login=async()=>{
    let url='http://localhost:3000/users?name='+username+'&password='+password
    let res=await fetch(url);
    res= await res.json()
    if(res.length > 0){
        localStorage.setItem('login',JSON.stringify(res))
        navigate('/list')
    }else{
        alert("authentication error")
    }
}
    return (
        <>
        <Menu/>
        <div className="center-div">
            <Form>
                <Form.Group className="mb-3" >
                    <Form.Label className="inputlabel">Username</Form.Label>
                    <Form.Control type="text" placeholder="name@example.com" className="inputcss" onChange={(event)=>setusername(event.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3" >
                    <Form.Label className="inputlabel">Password</Form.Label>
                    <Form.Control type="password" className="inputcss" onChange={(event)=>setpassword(event.target.value)} />
                </Form.Group>
                <div className="center-div">
                     <Button onClick={login} variant="primary" >Login</Button>
                </div>
           
            </Form>
        </div>
        </>
    )
}