import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="fa";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="rtl";}
const title="آتش و بلوط — آشپزخانه چوب‌سوز در پورتلند، اورگان";
const titles={};
const metadata=[{"name": "format-detection", "content": "telephone=no"}, {"name": "description", "content": "آشپزی چوب‌سوز شمال غرب اقیانوس آرام روی بلوط اورگان، در محله هنری آلبرتا در پورتلند."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
