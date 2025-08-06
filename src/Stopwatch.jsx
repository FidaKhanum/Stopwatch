import { useState,useRef, useEffect } from "react";

function Stopwatch(){

    const[isrunning,setIsrunning]=useState(false);
    const[elapsedtime,setElapsedtime]=useState(0);
    const intervalidref=useRef(null);
    const starttimeref=useRef(0);

    useEffect(()=>{
        if(isrunning){
            intervalidref.current=setInterval(()=>{
                setElapsedtime(Date.now()-starttimeref.current);
            },10);
        return()=>{
            clearInterval(intervalidref.current);
        }
        }
    },[isrunning]);

    function start(){
        setIsrunning(true);
        starttimeref.current=Date.now()-elapsedtime;
    }
    function stop(){
        setIsrunning(false);
    }
    function reset(){
        setElapsedtime(0);
        setIsrunning(false);

    }
    function formattime(){
        let hours=Math.floor(elapsedtime/(1000*60*60));
        let mins=Math.floor(elapsedtime/(1000*60)%60);
        let secs=Math.floor(elapsedtime/(1000)%60);
        let millisecs=Math.floor((elapsedtime%1000)/10);

        hours=String(hours).padStart(2,"0");
        mins=String(mins).padStart(2,"0");
        secs=String(secs).padStart(2,"0");
        millisecs=String(millisecs).padStart(2,"0");
        return `${hours}:${mins}:${secs}:${millisecs}`;
    }


    return(
        <>
        <div className="stop-watch">
            <div className="display">{formattime()}</div>
            <div className="controls">
                <button onClick={start} className="start-btn">Start</button>
                <button onClick={stop} className="stop-btn">Stop</button>
                <button onClick={reset} className="reset-btn">Reset</button>
            </div>
        </div>
        
        
        </>
    );
}
export default Stopwatch