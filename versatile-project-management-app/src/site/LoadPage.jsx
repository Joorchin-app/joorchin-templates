import {useEffect,useState} from "react";
import {useLocation,useNavigate,useParams} from "react-router-dom";
export default function LoadPage({load,children}) {const params=useParams(),location=useLocation(),navigate=useNavigate();const [view,setView]=useState(null),[error,setError]=useState(""),[version,setVersion]=useState(0);
useEffect(()=>{const refresh=()=>setVersion(v=>v+1);window.addEventListener("site:refresh",refresh);return ()=>window.removeEventListener("site:refresh",refresh);},[]);
useEffect(()=>{let current=true;setError("");setView(null);Promise.resolve().then(()=>load({params:Promise.resolve(params),children})).then(v=>{if(current)setView(v);}).catch(e=>{if(!current)return;if(e.redirect)navigate(e.redirect,{replace:true});else setError(e.message ?? "Unable to load this page.");});return ()=>{current=false};},[load,location.pathname,version]);
return error ? <div role="alert" className="p-8"><p>{error}</p><button onClick={()=>setVersion(v=>v+1)}>Retry</button></div> : view ?? <p role="status" className="p-8">Loading workspace…</p>;}

