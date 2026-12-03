import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="fa";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="rtl";}
const title="قهوه با کیان — دانه قهوه، دستگاه اسپرس و راه‌اندازی کافه";
const titles={};
const metadata=[{"name": "description", "content": "دانه قهوه تخصصی برشته‌شده در هفته، دستگاه‌های اسپرسوی حرفه‌ای و خدمات کامل راه‌اندازی کافه؛ از اولین طرح تا اولین سرو."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
