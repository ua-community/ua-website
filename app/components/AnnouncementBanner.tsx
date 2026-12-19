'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

const schedulePages = [
  { src: '/bengaluru-schedule-1.webp', alt: 'Page 1 of 2, 09:00–15:20. Registration, keynote, main talks and unconference.' },
  { src: '/bengaluru-schedule-2.webp', alt: 'Page 2 of 2, 15:35–19:00. Lightning talks, closing and afterparty.' },
]

export default function AnnouncementBanner() {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <aside
      className="site-announcement"
      aria-label="Announcement"
      onKeyDown={(event) => {
        if (expanded && event.key === 'Escape') {
          setExpanded(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="announcement-banner">
        <button
          type="button"
          className="announcement-toggle"
          ref={toggle}
          aria-expanded={expanded}
          aria-controls="bengaluru-schedule"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="announcement-details">
            <span>User &amp; Agents Bengaluru</span>
            <span aria-hidden="true">·</span>
            <time dateTime="2026-12-19">19 Dec<span className="announcement-month">ember</span></time>
          </span>
          <span className="announcement-cta">
            <span className="announcement-cta-label">Schedule</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="m3 6 5 5 5-5" />
            </svg>
          </span>
        </button>
        <a
          className="announcement-cta"
          href="https://luma.com/7ezgb1yq"
          target="_blank"
          rel="noopener noreferrer"
        >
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
        </a>
      </div>
      <div id="bengaluru-schedule" hidden={!expanded}>
        {expanded && (
          <div className="announcement-schedule">
            {schedulePages.map(({ src, alt }) => (
              <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                <Image src={src} width={1500} height={2121} alt={alt} unoptimized />
                <span className="sr-only">Open full size in a new tab</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
