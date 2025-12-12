// "use client" // this make the server and client component 
// import axios from "axios" ;
// // import react from "react"
// import React, { useEffect, useState } from "react";

// async function dataFetching() {
//   const data = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
//   return data ; 
// }

// export default function Home() {

//   const [tiem , setTime] = useState(null) ;

  

//   // const time =  

//   useEffect(()=>{
//    async function fetch() {
//       const data = await dataFetching() ; 
//       console.log("the data is " , data) ;
//     }

//     fetch() ;
    
//   }, [] )


//   // const data = await axios.get("https://jsonplaceholder.typicode.com/todos/1")
//   // console.log("the data is " , data.data) ;

//   // console.log("another thign") ; 


//   return (
//     <>
//       <h1>  this is new chanfe </h1>
//     </> 
//   )
// }

import axios from "axios" ;
async function dataFetching() {
  const start = performance.now() ;
  const data = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
  const end = performance.now() ;

  const nettime  =  end - start ; 
  const actualdata = data.data ;

  console.log(" the time taken is " , nettime ) ; 
  return {actualdata , nettime} ;
}

export default async function Home() {

   const {actualdata ,nettime} = await dataFetching() ;
   console.log("sfkbl" , actualdata ,  nettime) ; 


  return (
    <>
        <h1> this is home page </h1>
    </>
  ) ;
}