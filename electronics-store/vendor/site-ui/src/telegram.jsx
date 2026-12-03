import React from 'react';
import { Button } from '@/components/ui/button';

/** @param {{children:React.ReactNode,title?:string,className?:string}} props */
export function MiniAppPage({ children, title, className = '' }) { return <main dir="rtl" className={`min-h-[100dvh] bg-background px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] text-foreground ${className}`}>{title ? <h1 className="mb-4 text-xl font-bold">{title}</h1> : null}{children}</main>; }

/** @param {{children:React.ReactNode,onClick?:()=>void,disabled?:boolean}} props */
export function StickyMainButtonBar({ children, onClick, disabled = false }) { return <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] backdrop-blur"><Button className="w-full" onClick={onClick} disabled={disabled}>{children}</Button></div>; }

/** @param {{title?:string,children:React.ReactNode}} props */
export function ListSection({ title, children }) { return <section className="mb-5" dir="rtl">{title ? <h2 className="mb-2 px-3 text-xs font-medium text-muted-foreground">{title}</h2> : null}<div className="divide-y overflow-hidden rounded-surface bg-card shadow-sm">{children}</div></section>; }

/** @param {{src?:string,name?:string,size?:number}} props */
export function TgAvatar({ src, name = '', size = 44 }) { const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join(''); return src ? <img src={src} alt={name} width={size} height={size} className="rounded-full object-cover" /> : <span role="img" aria-label={name} style={{ width: size, height: size }} className="inline-grid place-items-center rounded-full bg-primary font-semibold text-primary-foreground">{initials || '؟'}</span>; }
