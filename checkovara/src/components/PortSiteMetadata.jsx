import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="fa";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="rtl";}
const title="چکوارا | انقلاب در مدیریت چک";
const titles={};
const metadata=[{"name": "theme-color", "content": "#00704f"}, {"name": "color-scheme", "content": "light"}, {"name": "description", "content": "چکوارا — انقلاب در مدیریت چک. دفترچهٔ چک هوشمند: ثبت و پیگیری چک‌های دریافتی و پرداختی، یادآوری سررسید، تقویم شمسی و تصویر روشن از جریان نقدی."}, {"property": "og:type", "content": "website"}, {"property": "og:locale", "content": "fa_IR"}, {"property": "og:site_name", "content": "چکوارا"}, {"property": "og:title", "content": "چکوارا | انقلاب در مدیریت چک"}, {"property": "og:description", "content": "دفترچهٔ چک هوشمند: ثبت چک‌ها، تقویم شمسی سررسید و جریان نقدی در یک نگاه."}, {"property": "og:image", "content": "/og-image.jpg"}, {"property": "og:image:width", "content": "1200"}, {"property": "og:image:height", "content": "630"}, {"name": "twitter:card", "content": "summary_large_image"}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
