import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){let locale=navigator.language.toLowerCase().startsWith("fa")?"fa":"en";try {const saved=localStorage.getItem("skillforge.locale");if(saved==="en"||saved==="fa")locale=saved;} catch {} document.documentElement.lang=locale;document.documentElement.dir=locale==="fa"?"rtl":"ltr";}
const title="SkillForge Academy — Learn to Code in 12 Weeks";
const titles={};
const metadata=[{"name": "description", "content": "SkillForge Academy — beginner-friendly coding and data courses. Learn to code in 12 weeks with project-based courses in web development, data science and UX design."}, {"name": "theme-color", "content": "#14b39a"}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
