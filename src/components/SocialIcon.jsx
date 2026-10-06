export default function SocialIcon({ name }) {
  const normalized = name.toLowerCase()

  if (normalized.includes('instagram')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
      </svg>
    )
  }

  if (normalized.includes('facebook')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M13.8 20V12.3H16.3L16.7 9.3H13.8V7.5C13.8 6.6 14.1 6 15.4 6H16.8V3.3C16.5 3.2 15.7 3.1 14.7 3.1C12.5 3.1 11 4.4 11 7V9.3H8.6V12.3H11V20H13.8Z" fill="currentColor" />
      </svg>
    )
  }

  if (normalized.includes('tiktok')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M15.8 4.3C16.2 5.5 17.2 6.8 18.9 7.2V10.1C17.6 10.1 16.5 9.8 15.5 9.2V14.5C15.5 17.2 13.3 19.3 10.7 19.3C8 19.3 5.9 17.2 5.9 14.5C5.9 11.8 8 9.7 10.7 9.7C11 9.7 11.3 9.7 11.6 9.8V12.6C11.3 12.5 11 12.4 10.7 12.4C9.5 12.4 8.6 13.3 8.6 14.5C8.6 15.7 9.5 16.6 10.7 16.6C11.8 16.6 12.8 15.7 12.8 14.5V4.3H15.8Z" fill="currentColor" />
      </svg>
    )
  }

  if (normalized.includes('snapchat')) {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
        <path d="M12 4.6C14.6 4.6 16.7 6.7 16.7 9.3C16.7 10.2 16.9 11 17.4 11.6C17.8 12.1 18.4 12.5 19.1 12.7C18.8 13.4 18.2 13.9 17.4 14.1C17.2 14.2 17.1 14.4 17 14.6C16.8 15.4 16.1 16 15.3 16.1C14.8 16.2 14.4 16.4 14.1 16.7C13.5 17.2 12.8 17.4 12 17.4C11.2 17.4 10.5 17.2 9.9 16.7C9.6 16.4 9.2 16.2 8.7 16.1C7.9 16 7.2 15.4 7 14.6C6.9 14.4 6.8 14.2 6.6 14.1C5.8 13.9 5.2 13.4 4.9 12.7C5.6 12.5 6.2 12.1 6.6 11.6C7.1 11 7.3 10.2 7.3 9.3C7.3 6.7 9.4 4.6 12 4.6Z" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
    </svg>
  )
}
