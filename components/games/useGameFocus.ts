"use client";
import {useCallback,useEffect,useRef} from "react";
/** Position responsive play areas once on start/replay, without stealing scroll during moves. */
export function useGameFocus(shrink=true){
 const area=useRef<HTMLDivElement>(null),board=useRef<HTMLDivElement>(null),frame=useRef<number|null>(null);
 const align=useCallback(()=>{
   const root=area.current,grid=board.current;
   if(!root||!grid||root.dataset.gameActive!=="true")return;
   const vp=window.visualViewport,header=document.querySelector("body > header"),nav=document.querySelector('body > nav[aria-label="主要導覽"]');
   const headerH=header?.getBoundingClientRect().height||0,navH=nav?.getBoundingClientRect().height||0;
   const top=(vp?.offsetTop||0)+headerH+12,available=Math.max(96,(vp?.height||window.innerHeight)-headerH-navH-24);
   if(shrink){
     const extras=Math.max(0,root.offsetHeight-grid.offsetHeight);
     const ratio=grid.offsetWidth/Math.max(1,grid.offsetHeight);
     grid.style.maxWidth=`${Math.max(96,(available-extras-8)*ratio)}px`;
   }
   const rect=root.getBoundingClientRect();
   window.scrollTo({top:Math.max(0,window.scrollY+rect.top-top-Math.max(0,(available-rect.height)/2)),behavior:"instant"});
 },[shrink]);
 const schedule=useCallback(()=>{
   if(frame.current!==null)window.cancelAnimationFrame(frame.current);
   frame.current=window.requestAnimationFrame(()=>{frame.current=null;align();});
 },[align]);
 useEffect(()=>{
   const resize=()=>{if(area.current?.dataset.gameActive==="true")schedule();};
   window.addEventListener("resize",resize);window.visualViewport?.addEventListener("resize",resize);
   return()=>{if(frame.current!==null)window.cancelAnimationFrame(frame.current);window.removeEventListener("resize",resize);window.visualViewport?.removeEventListener("resize",resize);};
 },[schedule]);
 const setArea=useCallback((node:HTMLDivElement|null)=>{area.current=node;},[]);
 const setBoard=useCallback((node:HTMLDivElement|null)=>{board.current=node;},[]);
 const getBoard=useCallback(()=>board.current,[]);
 return {setArea,setBoard,getBoard,schedule};
}
