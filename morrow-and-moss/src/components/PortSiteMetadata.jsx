import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="ltr";}
const title="Morrow & Moss — Thoughtful pieces for home";
const titles={};
const metadata=[{"name": "description", "content": "Morrow & Moss — thoughtfully made pieces for the spaces we call home. Considered ceramics, textiles and finishing touches, made to be lived with."}, {"name": "theme-color", "content": "#2c352b"}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
