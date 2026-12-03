import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="ltr";}
const title="PulseFit Studio — HIIT, Yoga & Strength Classes | Claim Your Free Class";
const titles={};
const metadata=[{"name": "description", "content": "PulseFit Studio is a boutique gym in Brooklyn offering high-intensity HIIT, power yoga and coached strength training in small groups. Claim your free class today."}, {"name": "theme-color", "content": "#050505"}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
