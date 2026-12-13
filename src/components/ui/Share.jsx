import { useLanguage } from '../../features/i18n'
export default function Share() {
  const { lang } = useLanguage()
  const label = lang === 'ru' ? 'Поделиться в ' : 'Share on '
  const url = encodeURIComponent(window.location.origin + '/')
  return (
    <span className="share">
      <a
        href={'https://t.me/share/url?url=' + url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label + 'Telegram'}
        title={label + 'Telegram'}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.4"
        >
          <path d="M2 11 22 3 18 21 11 15 7 18 7 13Z M7 13 17 7 11 15" />
        </svg>
      </a>
      <a
        href={'https://vk.com/share.php?url=' + url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label + 'VK'}
        title={label + 'VK'}
      >
        VK
      </a>
    </span>
  )
}
