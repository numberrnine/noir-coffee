import Editorial from "../../features/animations/Editorial"
import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import styles from './Layout.module.css'

export default function Layout() {
  return (
    <div className={styles.root}>
      <Header />
      <main className={styles.main}>
        <Outlet />
        <Editorial />
      </main>
      <Footer />
    </div>
  )
}
