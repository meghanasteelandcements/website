import { useEffect, useState } from "react";

export default function useScroll(offset = 40){

    const [scrolled,setScrolled]=useState(false);

    useEffect(()=>{

        const handleScroll=()=>{

            setScrolled(window.scrollY>offset);

        };

        window.addEventListener("scroll",handleScroll);

        handleScroll();

        return()=>{

            window.removeEventListener("scroll",handleScroll);

        };

    },[offset]);

    return scrolled;

}