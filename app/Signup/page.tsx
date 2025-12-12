 "use client";

 import { useState } from "react";
 import axios from "axios" ;
 export default function Signup () {

    const [username , setUsername]  = useState("") ;  
    const [password , setPassword] = useState("") ;

    function submitHandler() {
        console.log(" form submitted " , username  , password   ) ; 

        axios.post("http://localhost:3000/api/v1/signup" , {
            username : username , 
            password : password
        }) ;
    }

    const changeHandler = (e) => {
        const {name , value} = e.target ;



        console.log(" the name is " , name  , " the value is " , value) ;

        if(name === "username") {
            setUsername(value) ;
        }else if(name === "password") {
            setPassword(value) ;
        }
    
    }

    return (
        <>
            <h1> this is signup page </h1>
            <input onChange = {changeHandler} type ="text" placeholder="Enter your name" value={username} name ="username" />
            <input onChange = {changeHandler} type ="password" placeholder="Enter your password" value = {password} name="password" />
            <button onClick={submitHandler}> Submit </button>
        </>
    )
 }