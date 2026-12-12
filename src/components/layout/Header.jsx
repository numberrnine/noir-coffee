import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../features/i18n/index.js'
import { navItems } from '../../router/routes.jsx'
import LangSwitcher from '../ui/LangSwitcher.jsx'
import styles from './Header.module.css'
export default function Header(){
 const {t,lang}=useLanguage(),[open,setOpen]=useState(false),{pathname}=useLocation()
 const burgerRef=useRef(null),mobileNavRef=useRef(null)
 useEffect(()=>setOpen(false),[pathname])
 useEffect(()=>{
  if(!open)return
  const previous=document.body.style.overflow
  document.body.style.overflow='hidden'
  const onKey=(event)=>{if(event.key==='Escape'){setOpen(false);burgerRef.current?.focus()}}
  document.addEventListener('keydown',onKey)
  mobileNavRef.current?.querySelector('a')?.focus()
  return()=>{document.body.style.overflow=previous;document.removeEventListener('keydown',onKey)}
 },[open])
 return <header className={styles.header}>
  <div className={styles.inner}>
   <Link to="/" className={styles.brand} aria-label="NOIR — home">NOIR</Link>
   <nav className={styles.nav} aria-label={t('footer.nav')}>{navItems.map(item=><NavLink key={item.to} to={item.to} end={item.to==='/'} className={({isActive})=>styles.navLink+(isActive?' '+styles.navLinkActive:'')}>{t('nav.'+item.key)}</NavLink>)}</nav>
   <div className={styles.actions}><LangSwitcher/><Link to="/reservations" className={styles.headerCta}>{lang==='ru'?'Бронь':'Reserve'} ↗</Link>
    <button ref={burgerRef} type="button" className={styles.burger+(open?' '+styles.burgerOpen:'')} onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="noir-mobile-nav" aria-label={open?t('common.closeMenu'):t('common.openMenu')}><span className={styles.burgerLine}/><span className={styles.burgerLine}/><span className={styles.burgerLine}/></button>
   </div>
  </div>
  <div id="noir-mobile-nav" ref={mobileNavRef} className={styles.mobileNav+(open?' '+styles.mobileNavOpen:'')} aria-hidden={!open}>
   <div className={styles.mobileNavTop}><span className={styles.mobileBrand}>NOIR</span><span className="mono">NAVIGATION / 06</span></div>
   <nav className={styles.mobileList} aria-label={t('footer.nav')}>{navItems.map((item,index)=><NavLink key={item.to} to={item.to} end={item.to==='/'} onClick={()=>setOpen(false)} className={({isActive})=>styles.mobileLink+(isActive?' '+styles.mobileLinkActive:'')}><span className={styles.mobileIndex}>0{index+1}</span><span>{t('nav.'+item.key)}</span><span className={styles.mobileArrow}>↗</span></NavLink>)}</nav>
   <div className={styles.mobileNavActions}><LangSwitcher/><Link to="/reservations" className="btn btn--light" onClick={()=>setOpen(false)}>{lang==='ru'?'Забронировать':'Reserve'} ↗</Link></div>
   <div className={styles.mobileNavBottom}><span>WARM LUXURY / EDITORIAL</span><span>© NOIR CONCEPT</span></div>
  </div>
 </header>
}
