import { useState, useEffect } from "react"
import img from "../../assets/heroBg.png"
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import data from "../../text.json"
import ZiyaraTicker from "./Ziyaraticker";
function Hero( {lang , setLang , words}) {
    const [showAbsoluteBars, setShowAbsoluteBars] = useState(typeof window !== 'undefined' ? window.innerWidth >= 720 : true);

    useEffect(() => {
        const handleResize = () => setShowAbsoluteBars(window.innerWidth >= 720);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useGSAP(() => {
        // big devices
        gsap.to(".placeholder1 .placeHoderChildLeft", {duration: 2, x: "-100%", delay:3 , ease: "power3.out"});
        gsap.to(".placeholder1 .placeHoderChildRight", {duration: 2, x: "100%", delay:3 , ease: "power3.out"});
        gsap.to(".placeholder2 .placeHoderChildLeft", {duration: 2, x: "-100%", delay:2 , ease: "power3.out"});
        gsap.to(".placeholder2 .placeHoderChildRight", {duration: 2, x: "100%", delay:2 , ease: "power3.out"});
        gsap.to(".placeholder3 .placeHoderChildLeft", {duration: 2, x: "-100%", delay:3 , ease: "power3.out"});
        gsap.to(".placeholder3 .placeHoderChildRight", {duration: 2, x: "100%", delay:3 , ease: "power3.out"});
        gsap.to(".placeholder1 .placehoderElderChild" , {delay: 3 , opacity: 0, duration: 1})
        gsap.to(".placeholder2 .placehoderElderChild" , {delay: 2 , opacity: 0, duration: 1})
        gsap.to(".placeholder3 .placehoderElderChild" , {delay: 3 , opacity: 0, duration: 1})
        // small devices
        gsap.to(".placeholderSmall .placehoderElderChild" , {delay:2.5, opacity:0, duration:2 , ease:"power3.out"})    
        gsap.to(".placeholderSmall .placeHoderChildLeft" , {delay:2.5, x:"-100%", duration:2 , ease:"power3.out"})    
        gsap.to(".placeholderSmall .placeHoderChildRight" , {delay:2.5, x:"100%", duration:2 , ease:"power3.out"})    
        // place animation
        gsap.from(".placeContainer" , {delay:5, opacity:0, duration:1 , y: 100 , stagger: 0.1, ease:"power3.out"}) 
        // place animattion sign
        gsap.from(".smallSign" , {delay:5.5 , opacity:0, duration:0.5 , scale:0 , ease:"power3.out"})
        gsap.from(".bigSign" , {delay:5 , opacity:0, duration:0.5 , scale:0 , ease:"power3.out"})
        // lang animation
        gsap.from(".langBox" , {delay:5 , opacity:0, duration:1 , y: 50 , ease:"power3.out"})    
        gsap.from(".buttons div", {delay:5 , opacity:0, duration:1 , y: 50 , stagger: 0.1, ease:"power3.out"})    
    }, []);
    return (
        <div className="xl:h-screen h-[85vh] w-screen  flex flex-col ">
            <div className="w-screen flex-1 ">
                <div className="w-full h-full pl-10 pr-10 pt-5 pb-5 ">
                    <div className="w-full h-full relative " style={{backgroundImage: `url(${img})`,backgroundSize: "cover",backgroundPosition: "center",backgroundRepeat: "no-repeat"}}>
                        {/* text content */}
                        <div className="w-full h-full flex flex-col items-center justify-center">
                            
                            <svg className="w-full max-w-[581px] h-auto scale-[0.5] xl:scale-[1] relative z-10" width="581" height="414" viewBox="0 0 581 414" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g filter="url(#filter0_d_11_11)">
                                <path id="path" d="M90.4781 56.149C78.6061 58.375 66.7341 60.601 54.8621 62.827C42.9901 65.053 31.1181 67.279 19.2461 69.505L41.5061 25.356C53.3781 23.13 65.2501 20.904 77.1221 18.678C88.9941 16.452 100.866 14.226 112.738 12L90.4781 56.149ZM63.94 151.107C59.488 148.139 55.1597 148.139 50.955 151.107C46.9977 153.828 43.4113 157.909 40.196 163.35C37.228 168.544 34.7547 173.738 32.776 178.932C30.7973 183.879 29.5607 187.094 29.066 188.578C28.8187 189.32 29.3133 190.309 30.55 191.546C31.7867 192.783 32.8997 193.648 33.889 194.143C41.0617 197.358 48.4817 197.853 56.149 195.627C64.0637 193.401 70.7417 190.68 76.183 187.465C77.667 186.476 78.1617 184.25 77.667 180.787C77.1723 177.077 76.0593 173.12 74.328 168.915C72.5967 164.71 70.7417 160.877 68.763 157.414C66.7843 153.951 65.1767 151.849 63.94 151.107ZM93.249 187.465C91.2703 196.616 88.5497 205.397 85.087 213.806C81.8717 221.968 77.1723 229.141 70.989 235.324C64.8057 241.26 56.52 245.588 46.132 248.309C35.002 251.277 26.84 250.782 21.646 246.825C16.452 242.868 13.484 236.808 12.742 228.646C12.2473 220.237 13.113 210.714 15.339 200.079C17.565 189.196 20.533 178.437 24.243 167.802C32.6523 143.069 40.938 125.261 49.1 114.378C57.5093 103.248 65.1767 97.5593 72.102 97.312C79.0273 96.8173 84.716 100.651 89.168 108.813C93.62 116.975 96.3407 127.981 97.33 141.832C98.3193 155.435 96.959 170.646 93.249 187.465ZM216.267 202.51C214.783 210.672 212.434 219.329 209.218 228.48C206.25 237.384 202.911 245.793 199.201 253.708C195.491 261.375 191.658 267.559 187.7 272.258C179.291 282.151 168.656 289.942 155.794 295.631C143.18 301.32 127.475 303.917 108.677 303.422C97.0527 303.175 86.6647 302.68 77.5134 301.938C68.3621 300.949 61.3131 299.712 56.3664 298.228C51.4197 296.744 49.3174 294.765 50.0594 292.292C51.0487 289.571 55.6244 286.356 63.7864 282.646C72.1957 278.689 85.1807 273.989 102.741 268.548C117.829 263.849 132.421 258.778 146.519 253.337C160.865 247.896 173.973 241.218 185.845 233.303C196.975 225.883 205.508 215.619 211.444 202.51C211.939 201.026 212.805 200.408 214.041 200.655C215.278 200.655 216.02 201.273 216.267 202.51ZM251.049 91.952L274.422 48.545L288.52 259.644L265.518 303.422L251.049 91.952ZM350.251 368.149C338.379 370.375 326.507 372.601 314.635 374.827C302.763 377.053 290.891 379.279 279.019 381.505L301.279 337.356C313.151 335.13 325.023 332.904 336.895 330.678C348.767 328.452 360.639 326.226 372.511 324L350.251 368.149ZM377.302 212.527C377.302 217.968 376.436 224.152 374.705 231.077C372.973 237.755 370.5 245.051 367.285 252.966C360.854 269.537 351.826 281.038 340.202 287.469C325.609 295.878 300.752 301.196 265.631 303.422L272.309 253.708C291.353 252.719 307.059 251.482 319.426 249.998C332.04 248.267 341.438 246.288 347.622 244.062C360.483 239.61 370.005 228.851 376.189 211.785L377.302 212.527ZM544.93 129.599C539.983 136.03 534.913 142.337 529.719 148.52C524.772 154.951 519.702 161.381 514.508 167.812L488.167 143.326C493.114 136.895 498.184 130.465 503.378 124.034C508.572 117.603 513.642 111.296 518.589 105.113L544.93 129.599ZM548.138 202.51C546.654 210.672 544.305 219.329 541.089 228.48C538.121 237.384 534.782 245.793 531.072 253.708C527.362 261.375 523.529 267.559 519.571 272.258C511.162 282.151 500.527 289.942 487.665 295.631C475.051 301.32 459.346 303.917 440.548 303.422C428.924 303.175 418.536 302.68 409.384 301.938C400.233 300.949 393.184 299.712 388.237 298.228C383.291 296.744 381.188 294.765 381.93 292.292C382.92 289.571 387.495 286.356 395.657 282.646C404.067 278.689 417.052 273.989 434.612 268.548C449.7 263.849 464.292 258.778 478.39 253.337C492.736 247.896 505.844 241.218 517.716 233.303C528.846 225.883 537.379 215.619 543.315 202.51C543.81 201.026 544.676 200.408 545.912 200.655C547.149 200.655 547.891 201.273 548.138 202.51Z" fill="#E35D4C"/>
                                </g>
                            </svg>
                            <div className="buttons w-[70%] min-[621px]:w-[calc(40%-40px)] h-10 text-[10px] xl:text-[16px] flex items-center justify-evenly relative z-20">
                                <a href="#" className='w-[60%] xl:w-[40%]'>
                                <div class=' bg-[#D36553] text-[#E6DCC6] p-4 text-center font-bold hover:brightness-90 cursor-pointer'>{words.hero.theMenu}</div>                         
                                </a>
                                <a href="#" className='w-[35%] xl:w-[22%]'>
                                <div class=" bg-secondary text-[#E6DCC6] p-4 text-center font-bold hover:brightness-90 cursor-pointer">{words.hero.theStory}</div>                         
                                </a>
                            </div>
                            {/* the places  */}
                            <div className="absolute flex justify-between gap-8 bottom-10 left-6">
                                <div className="relative">
                                    <div className="smallSign w-3 h-3 rounded-full bg-[#D36553] absolute left-0 top-[50%] -translate-y-[50%]"></div>
                                    <div className="bigSign w-3 h-3 rounded-full bg-[#D36553] absolute left-0 top-[50%] -translate-y-[50%] scale-[2] "></div>
                                </div>
                                <div className="text-[#E6DCC6] text-[14px] flex flex-col gap-2 h-12  overflow-hidden">
                                    <div className="placeContainer">
                                        <div className="firstPlace">
                                            <h6>El Moez Street</h6>
                                            <h6>شارع المعز </h6>
                                        </div>
                                    </div>
                                    <div className="placeContainer">
                                        <div className="secondPlace">
                                            <h6>Pyramids</h6>
                                            <h6>الأهرامات</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* the language */}
                            <div className="absolute w-20 h-10 bg-secondary right-[50%] translate-x-[50%] top-5 rounded-full flex items-center justify-between z-[10] font-bold langBox">
                                <div onClick={() => setLang('ar')} className="w-1/2 h-full rounded-full flex items-center justify-center cursor-pointer z-[10]" 
                                    style={{color: lang === 'ar' ? '#473627' : '#E6DCC6'}}
                                    >
                                    <h6>Ar</h6>
                                </div>
                                <div onClick={() => setLang('en')} className="w-1/2 h-full rounded-full flex items-center justify-center cursor-pointer z-[10]"
                                    style={{color: lang === 'en' ? '#473627' : '#E6DCC6'}}
                                    >
                                    <h6>En</h6>
                                </div>
                                <div className="w-8 h-8 bg-main rounded-full absolute top-1/2 -translate-y-1/2 z-[5] transition-all duration-300 ease-in-out" style={{ left: lang === 'ar' ? '4px' : '44px' }}></div>
                            </div>
                            {/* absolute divs */}
                            {showAbsoluteBars ? (
                                <>
                                    <div className="absolute w-10 h-full bg-main left-[calc(33%-20px)]  top-0"></div>
                                    <div className="absolute w-10 h-full bg-main right-[calc(33%-20px)]  top-0"></div>
                                    <div className="absolute overflow-hidden w-[calc(33%-20px)]  h-full left-0 placeholder placeholder1">
                                        <div className="w-full h-full absolute top-0 left-0 bg-main placehoderElderChild"></div>
                                        <div class="placeHoderChildLeft"></div>
                                        <div class="placeHoderChildRight"></div>
                                    </div>
                                    <div className="absolute overflow-hidden w-[calc(33%-20px)]  h-full placeholder placeholder2">
                                        <div className="w-full h-full absolute top-0 left-0 bg-main placehoderElderChild"></div>
                                        <div class="placeHoderChildLeft"></div>
                                        <div class="placeHoderChildRight"></div>
                                    </div>
                                    <div className="absolute overflow-hidden w-[calc(33%-20px)]  h-full right-0 placeholder placeholder3">
                                        <div className="w-full h-full bg-main absolute top-0 left-0 placehoderElderChild"></div>
                                        <div class="placeHoderChildLeft"></div>
                                        <div class="placeHoderChildRight"></div>
                                    </div>
                                </>
                            ):
                                <>
                                    <div className="w-full h-full absolute left-0  top-0 placeholderSmall">
                                        <div className="w-full h-full absolute top-0 left-0 placehoderElderChild"></div>
                                        <div className=" placeHoderChildLeft"></div>
                                        <div className=" placeHoderChildRight"></div>
                                    </div>
                                </>
                            }

                        </div>
                    </div>
                </div>
            </div>
            <div className="w-screen h-16 bg-secondary relative overflow-hidden">
                <ZiyaraTicker />
            </div>
        </div>
    )
}

export default Hero





