import { useState, useEffect } from 'react'
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import Hero from './pages/hero/Hero';
import Menu from './pages/menu/Menu';
import Ziyaramenu from './pages/ziyaramenu/Ziyaramenu';
import './App.css'
import data from "./text.json"

import { ScrollTrigger } from "gsap/ScrollTrigger";
// ScrollSmoother requires ScrollTrigger
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP);

function App() {
  const [lang, setLang] = useState('ar')
  const [words, setWords] = useState(data[lang])

  useEffect(() => {
    setWords(data[lang])
  }, [lang])
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 1,
      effects: true
    });

    const xTo = gsap.quickTo(".mouseMoveBox", "x", { duration: 0.3, ease: "power3" });
    const yTo = gsap.quickTo(".mouseMoveBox", "y", { duration: 0.3, ease: "power3" });

    gsap.set(".mouseMoveBox", { xPercent: -50, yPercent: -50 });

    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (target.closest && (target.closest('a, button , .hover') || window.getComputedStyle(target).cursor === 'pointer')) {
        gsap.to(".mouseMoveBox", {
          backgroundColor: "#C9A24A",
          boxShadow: "0 0 30px rgba(201,162,74,0.8), 0 0 80px rgba(201,162,74,0.5), 0 0 120px rgba(201,162,74,0.3)",
          duration: 0.3,
          overwrite: "auto"
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (target.closest && (target.closest('a, button , .hover') || window.getComputedStyle(target).cursor === 'pointer')) {
        gsap.to(".mouseMoveBox", {
          backgroundColor: "#473627",
          boxShadow: "0 0 30px rgba(71,54,39,0.8), 0 0 80px rgba(71,54,39,0.5), 0 0 120px rgba(71,54,39,0.3)",
          duration: 0.3,
          overwrite: "auto"
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  });
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='mouseMoveBox hidden min-[721px]:block fixed top-0 left-0 w-5 h-5 z-[9999] rounded-full bg-secondary pointer-events-none shadow-[0_8px_30px_rgba(0,0,0,0.3),0_0_40px_rgba(71,54,39,0.5)]'></div>
      <div id="smooth-wrapper">
        <div id="smooth-content" className=' w-screen bg-main'>
          <Hero lang={lang} setLang={setLang} words={words} />
          {/* <Menu words={words} /> */}
          <Ziyaramenu words={words} lang={lang} />
        </div>
      </div>
    </>
  )
}

export default App
