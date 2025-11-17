import React, { useEffect, useState } from "react";
import {data} from "./data";
import "./App.css";

export default function App(){

  const [activeImg,setActiveImg]=useState(0);
  

  function handlePrev(){
    if(activeImg<=0){
      setActiveImg(data.length - 1);
    }else{
      setActiveImg(activeImg - 1);
    }
    
  }

   function handleNext(){
    setActiveImg((activeImg + 1)% data.length);
  }

  useEffect(() => {

    const timeout=setTimeout(() => {
     handleNext();
    }, 2000);
   
    return () => {
      clearTimeout(timeout);
    };

  },[activeImg]);

 

  return(
    <>
    <div className="carousel">
      <button onClick={handlePrev}>Prev</button>
      <br/>
    {data.map((item,i)=>{
      return(<img
        className={activeImg=== i ? "show" : "hide"}
        key={item.id}
        src={item.url}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        width={600}
        height={600}
        title={item.alt}/>)
    })}
    <br />
    <button onClick={handleNext}>Next</button>
    </div>
    </>
  );
}