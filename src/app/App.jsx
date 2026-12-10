import { Routes, Route } from 'react-router-dom'
import Layout from '../components/layout/Layout.jsx'
import ScrollToTop from '../components/ui/ScrollToTop.jsx'
import { routes } from '../router/routes.jsx'
import NotFound from '../pages/NotFound.jsx'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
