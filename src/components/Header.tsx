'use client';
import Link from 'next/link';
import {useState,useEffect,useRef} from 'react';
import {Arrow} from './Arrow';
import {profile} from '@/data/profile';
import s from './Header.module.css';
export function Header({light=false}:{light?:boolean}){
 const [open,setOpen]=useState(false);
 const [hidden,setHidden]=useState(false);
 const [scrolled,setScrolled]=useState(false);
 const menu=useRef<HTMLButtonElement>(null);
 const bar=useRef<HTMLElement>(null);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&open){setOpen(false);menu.current?.focus()}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[open]);
 // Close the mobile menu when a tap lands outside the header.
 useEffect(()=>{if(!open)return;const tap=(e:PointerEvent)=>{if(bar.current&&!bar.current.contains(e.target as Node))setOpen(false)};document.addEventListener('pointerdown',tap);return()=>document.removeEventListener('pointerdown',tap)},[open]);
 // Hide while reading down the page; bring the navigation back on any scroll up.
 useEffect(()=>{
  let last=window.scrollY,frame=0;
  const update=()=>{frame=0;const y=Math.max(0,window.scrollY),height=bar.current?.offsetHeight??100,delta=y-last;
   setScrolled(y>height);
   if(y<=height)setHidden(false);else if(Math.abs(delta)>6)setHidden(delta>0);
   last=y};
  const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
  window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{window.removeEventListener('scroll',onScroll);cancelAnimationFrame(frame)};
 },[]);
 const close=()=>setOpen(false);
 return <header ref={bar} className={`${s.header} ${light?s.light:''} ${hidden&&!open?s.hidden:''} ${scrolled?s.scrolled:''}`} onFocus={()=>setHidden(false)}><div className={`page-frame ${s.inner}`}>
  <Link href="/" className={s.logo} aria-label="Beril Berekhya, home">beril<span>.</span></Link>
  <button ref={menu} className={s.menuButton} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'−':'+'}</span></button>
  <nav id="main-navigation" aria-label="Main navigation" className={`${s.nav} ${open?s.open:''}`}>
   <Link href="/work" onClick={close}>Work <span>(10)</span></Link><Link href="/#about" onClick={close}>About</Link><Link href="/#capabilities" onClick={close}>What I do</Link>
   <div className={s.menuExtras}><a href={`mailto:${profile.email}`} onClick={close}>Let’s talk <Arrow size={18}/></a><a href={profile.cv} download onClick={close}>Résumé (PDF) <Arrow direction="down" size={18}/></a></div>
  </nav>
  <a href={`mailto:${profile.email}`} className={s.contact}>Let’s talk <Arrow size={16}/></a>
 </div>{open&&<div className={s.backdrop} aria-hidden="true" onClick={close}/>}</header>;
}
