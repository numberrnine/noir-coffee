import Share from '../ui/Share'
import { useRef, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../../features/i18n'
import { navItems } from '../../router/routes'
import LangSwitcher from '../ui/LangSwitcher'

export default function Header() {
  const { t } = useLanguage(),
    drawer = useRef(null),
    { pathname } = useLocation()
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const sync = () => setSolid(window.scrollY > 32)
    sync()
    window.addEventListener('scroll', sync)
    return () => window.removeEventListener('scroll', sync)
  }, [])
  useEffect(() => {
    drawer.current.close()
  }, [pathname])
  const close = () => drawer.current.close()
  return (
    <header className={'mast ' + (solid ? 'solid' : '')}>
      <Link className="word" to="/">
        NOIR
      </Link>
      <nav>
        {navItems.slice(1).map((i) => (
          <NavLink key={i.key} to={i.to}>
            {t('nav.' + i.key)}
          </NavLink>
        ))}
      </nav>
      <LangSwitcher />
      <button
        aria-label={t('common.openMenu')}
        aria-haspopup="dialog"
        className="toggle"
        onClick={(e) => {
          e.currentTarget.focus()
          drawer.current.showModal()
        }}
      >
        <i />
      </button>
      <dialog
        ref={drawer}
        aria-label={t('footer.nav')}
        onClick={(e) => {
          if (e.clientX < drawer.current.getBoundingClientRect().left) close()
        }}
      >
        <div>
          <Link onClick={close} to="/" className="word">
            NOIR
          </Link>
          <button aria-label={t('common.closeMenu')} onClick={close}>
            ×
          </button>
        </div>
        <nav>
          {navItems.map((i, n) => (
            <NavLink
              key={i.key}
              style={{ '--order': n }}
              to={i.to}
              onClick={close}
            >
              <span>0{n + 1}</span>
              {t('nav.' + i.key)}
            </NavLink>
          ))}
        </nav>
        <div>
          <LangSwitcher />
          <Share />
        </div>
      </dialog>
    </header>
  )
}
