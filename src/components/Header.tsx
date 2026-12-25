import React, { useState, useEffect } from 'react';
import { Menu, X, Droplet } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
const items = ['Home', 'About', 'Process', 'Gallery', 'Contact'];
const reviewUrl = 'https://g.page/r/CdYhgAOh2-5mEBI/review';
const whatsappUrl = 'https://wa.me/c/917396236286';
export const Header: React.FC = () => {
 const [isOpen,setIsOpen]=useState(false); const [isScrolled,setIsScrolled]=useState(false); const location=useLocation();
 useEffect(()=>{const f=()=>setIsScrolled(window.scrollY>10);window.addEventListener('scroll',f);return()=>window.removeEventListener('scroll',f);},[]);
 const href=(item:string)=>location.pathname==='/'?`#${item.toLowerCase()}`:`/#${item.toLowerCase()}`;
 const cls='font-medium !text-emerald-800 transition hover:!text-emerald-600';
 return <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled?'bg-white py-3 shadow-md':'bg-white py-5 shadow-sm'}`}><div className="container mx-auto flex items-center justify-between px-4 md:px-6"><Link to="/" className="flex items-center" aria-label="SLN Products home"><Droplet className="h-8 w-8 text-emerald-700"/><span className="ml-2 font-serif text-xl font-bold text-emerald-900">SLN Products</span></Link><nav className="hidden items-center space-x-7 md:flex">{items.map(i=><a key={i} href={href(i)} className={cls}>{i}</a>)}<Link to="/blog" className={cls}>Blog</Link><a href={reviewUrl} target="_blank" rel="noreferrer" className={cls}>Review Us</a></nav><div className="hidden md:block"><a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-800 px-5 py-2.5 font-semibold text-white hover:bg-emerald-700">View WhatsApp Catalogue</a></div><button className="text-emerald-800 md:hidden" onClick={()=>setIsOpen(!isOpen)} aria-label={isOpen?'Close menu':'Open menu'}>{isOpen?<X size={24}/>:<Menu size={24}/>}</button></div>{isOpen&&<div className="bg-white shadow-lg md:hidden"><div className="container mx-auto flex flex-col space-y-4 px-4 py-4">{items.map(i=><a key={i} href={href(i)} className={cls} onClick={()=>setIsOpen(false)}>{i}</a>)}<Link to="/blog" className={cls} onClick={()=>setIsOpen(false)}>Blog</Link><a href={reviewUrl} target="_blank" rel="noreferrer" className={cls} onClick={()=>setIsOpen(false)}>Review Us</a><a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-800 px-5 py-3 text-center font-semibold text-white" onClick={()=>setIsOpen(false)}>View WhatsApp Catalogue</a></div></div>}</header>;
};
