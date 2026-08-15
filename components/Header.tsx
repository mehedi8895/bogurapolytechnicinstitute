'use client';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Header(){
 const [open,setOpen]=useState(false);
 return <header className="header"><div className="topline"><div>গণপ্রজাতন্ত্রী বাংলাদেশ সরকার • কারিগরি শিক্ষা অধিদপ্তরাধীন</div><div className="toplinks"><span>শিক্ষার্থী পোর্টাল</span><span>শিক্ষক পোর্টাল</span></div></div><div className="navwrap"><a className="brand" href="#home"><div className="brandmark">BPI</div><div><strong>বগুড়া সরকারি পলিটেকনিক ইন্সটিটিউট</strong><small>Bogura Government Polytechnic Institute</small></div></a><button className="menubtn" onClick={()=>setOpen(!open)} aria-label="মেনু">{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}><a href="#home">হোম</a><a href="#about">আমাদের প্রতিষ্ঠান</a><a href="#academic">একাডেমিক</a><a href="#teachers">শিক্ষক ও কর্মকর্তা</a><a href="#admission">ভর্তি</a><a href="#notices">নোটিশ</a><a href="#gallery">গ্যালারি</a><a href="#contact">যোগাযোগ</a><a className="navcta" href="#services">ই-সেবা <ChevronDown size={15}/></a></nav></div></header>
}
