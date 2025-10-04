import { useEffect, useState } from 'react';
export default function ThemeToggle(){
  const [dark, setDark] = useState(() => localStorage.getItem('theme')==='dark');
  useEffect(()=>{
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark?'dark':'light');
  },[dark]);
  return <button className="btn btn-outline-light ms-2" onClick={()=>setDark(d=>!d)}>{dark?'Claro':'Oscuro'}</button>;
}
