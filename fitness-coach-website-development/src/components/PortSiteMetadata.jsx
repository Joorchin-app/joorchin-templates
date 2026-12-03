import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="ltr";}
const title="Halftime Strength — 1:1 Strength Coaching with Coach Dara Osei";
const titles={};
const metadata=[{"name": "description", "content": "Halftime Strength — 1:1 strength coaching with Coach Dara Osei. Evidence-led programming, Bermondsey and online."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
