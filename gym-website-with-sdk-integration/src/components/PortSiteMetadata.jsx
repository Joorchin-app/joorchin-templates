import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="ltr";}
const title="Crucible Strength Co. — Sheffield Strength & Conditioning";
const titles={};
const metadata=[{"name": "theme-color", "content": "#E8E2D6"}, {"name": "description", "content": "Crucible Strength Co. — a 21,000 sq ft strength and conditioning hall in a converted iron foundry on Kelham Island, Sheffield. Coached sessions, open floor, first week free."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
