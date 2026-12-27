/** @param {{children:React.ReactNode,title?:string,className?:string}} props */
export function MiniAppPage({ children, title, className }: {
    children: React.ReactNode;
    title?: string;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{children:React.ReactNode,onClick?:()=>void,disabled?:boolean}} props */
export function StickyMainButtonBar({ children, onClick, disabled }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{title?:string,children:React.ReactNode}} props */
export function ListSection({ title, children }: {
    title?: string;
    children: React.ReactNode;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{src?:string,name?:string,size?:number}} props */
export function TgAvatar({ src, name, size }: {
    src?: string;
    name?: string;
    size?: number;
}): import("react/jsx-runtime").JSX.Element;
import React from 'react';
