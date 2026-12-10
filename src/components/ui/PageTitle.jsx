import RevealText from './RevealText.jsx'

export default function PageTitle({ eyebrow, title, lead, className = '', ...rest }) {
  return (
    <header className={`page-title ${className}`.trim()} {...rest}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <RevealText as="h1" className="display" type="lines">
        {title}
      </RevealText>
      {lead && <p className="lead page-title__lead">{lead}</p>}
    </header>
  )
}
