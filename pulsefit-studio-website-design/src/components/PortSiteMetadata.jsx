import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="ltr";}
const title="PulseFit Studio | HIIT, Yoga & Strength Training in Brooklyn";
const titles={};
const metadata=[{"name": "theme-color", "content": "#0a0a0a"}, {"name": "description", "content": "PulseFit Studio is a boutique gym in Brooklyn offering HIIT, yoga and strength training in coached 45-minute sessions. Your first class is free."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
