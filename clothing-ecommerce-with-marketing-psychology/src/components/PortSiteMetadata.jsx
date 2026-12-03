import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="en";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="ltr";}
const title="J-T — Atelier for men & women";
const titles={};
const metadata=[{"name": "description", "content": "Double-face wool overcoats, bias-cut silk and knitwear made in small runs. Free shipping over $250, 30-day free returns."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
