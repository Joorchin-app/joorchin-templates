import {useEffect} from "react";
import {useLocation} from "react-router-dom";
const initialLanguage="fa";
if(typeof document!=="undefined"){document.documentElement.lang=initialLanguage;document.documentElement.dir="rtl";}
const title="لوتکا | مرغ، گوشت و ماهی تازه در لاهیجان";
const titles={"/": "لوتکا — پیشخوان تازه‌های خزر در لاهیجان", "/products": "محصولات — لوتکا", "/services": "خدمات — لوتکا", "/gallery": "گالری — لوتکا", "/faq": "سوالات متداول — لوتکا", "/contact": "تماس با ما — لوتکا", "/auth": "ورود / ثبت‌نام — لوتکا", "/checkout": "تسویه سفارش — لوتکا", "/checkout/success": "رسید سفارش — لوتکا"};
const metadata=[{"name": "description", "content": "پیشخوان آنلاین لوتکا: مرغ بومی، گوشت قرمز، ماهی صید روز دریای خزر، میگو و ماهی شور گیلان — با زنجیرهٔ سرد، پیک اختصاصی و تحویل در لاهیجان و حومه."}];
export default function PortSiteMetadata(){const {pathname}=useLocation();useEffect(()=>{document.title=titles[pathname]??title;for(const entry of metadata){const kind=entry.property?"property":"name",value=entry[kind];let node=document.head.querySelector(`meta[${kind}="${value}"]`);if(!node){node=document.createElement("meta");node.setAttribute(kind,value);document.head.appendChild(node);}node.setAttribute("content",entry.content??"");}},[pathname]);return null;}
