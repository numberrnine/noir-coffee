import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../features/i18n/index.js'
import { navItems } from '../../router/routes.jsx'
import LangSwitcher from '../ui/LangSwitcher.jsx'
import styles from './Header.module.css'

export default function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const prevOverflowRef = useRef('')
  const mobileNavRef = useRef(null)
  const burgerRef = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const el = mobileNavRef.current
    if (!el) return
    if (open) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        requestAnimationFrame(() => burgerRef.current?.focus())
      }
    }
    document.addEventListener('keydown', onKey)
    prevOverflowRef.current = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => mobileNavRef.current?.querySelector('a')?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflowRef.current || ''
    }
  }, [open])

  return (
    <header className={`${styles.header}${open ? ` ${styles.headerOpen}` : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label={t('common.brand')}>NOIR</Link>
        <nav className={styles.nav} aria-label={t('footer.nav')}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}
              className={({ isActive }) => `${styles.navLink}${isActive ? ` ${styles.navLinkActive}` : ''}`}>
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
        </nav>
        <div className={styles.actions}>
          <LangSwitcher />
          <button ref={burgerRef} type="button" className={`${styles.burger}${open ? ` ${styles.burgerOpen}` : ''}`}
            onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-nav"
            aria-label={open ? t('common.closeMenu') : t('common.openMenu')}>
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
            <span className={styles.burgerLine} />
          </button>
        </div>
      </div>
      <div id="mobile-nav" ref={mobileNavRef}
        className={`${styles.mobileNav}${open ? ` ${styles.mobileNavOpen}` : ''}`} aria-hidden={!open}>
        <div className={styles.mobileNavTop}>
          <span className={styles.mobileBrand}>NOIR</span>
          <span className="mono">MENU / 0{navItems.length}</span>
        </div>
        <nav className={styles.mobileList} aria-label={t('footer.nav')}>
          {navItems.map((item, index) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}
              className={({ isActive }) => `${styles.mobileLink}${isActive ? ` ${styles.mobileLinkActive}` : ''}`}
              onClick={() => setOpen(false)}>
              <span className={styles.mobileIndex}>{String(index + 1).padStart(2, '0')}</span>
              <span>{t(`nav.${item.key}`)}</span>
              <span className={styles.mobileArrow}>↗</span>
            </NavLink>
          ))}
        </nav>
        <div className={styles.mobileNavBottom}>
          <span>RU / EN</span>
          <span>© NOIR — SPECIALTY COFFEE</span>
        </div>
      </div>
    </header>
  )
}
