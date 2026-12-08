export default function AnnouncementBanner() {
  return (
    <aside className="site-announcement" aria-label="Announcement">
      <a
        className="announcement-banner"
        href="https://luma.com/7ezgb1yq"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="announcement-details">
          <span>User &amp; Agents Bengaluru</span>
          <span aria-hidden="true">·</span>
          <time dateTime="2026-12-19">19 December</time>
        </span>
        <span className="announcement-cta">
          <span className="announcement-cta-label">Register</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </span>
      </a>
    </aside>
  )
}
