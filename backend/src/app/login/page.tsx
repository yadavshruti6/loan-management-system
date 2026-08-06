"use client";

import { useState } from "react";

export default function Login(){

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const login=async()=>{

await fetch("http://localhost:5000/api/auth/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

});

alert("Login API Called");

}

return(

<div className="min-h-screen flex justify-center items-center bg-green-50">

<div className="bg-white p-8 rounded-xl shadow-lg w-96">

<h1 className="text-3xl font-bold text-center mb-6">
Login
</h1>

<input
className="border p-2 w-full mb-3"
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
className="border p-2 w-full mb-4"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button
onClick={login}
className="bg-green-600 text-white w-full p-2 rounded"
>

Login

</button>

</div>

</div>

);

}
