import type { CSSProperties, ReactNode } from 'react';
import type { CityEvent, EventSection } from './data';
import './events.css';

function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function SectionHeading({
  index,
  title,
  id,
}: {
  index: string;
  title: string;
  id: string;
}) {
  return (
    <div className="event-section-heading">
      <span className="event-section-index">{index}</span>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

export function EventWebsite({ event }: { event: CityEvent }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    description: event.introduction,
    startDate: event.date + 'T' + event.startTime + ':00+05:30',\n    endDate: event.date + 'T' + event.endTime + ':00+05:30',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: event.venue.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: event.venue.address,
        addressLocality: event.city,
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
    },
    organizer: { '@type': 'Organization', name: 'User & Agents', url: event.links.community },
    url: event.domain,
    offers: { '@type': 'Offer', url: event.links.register, price: 0, priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
  };

  const sections: Record<EventSection, ReactNode> = {
    about: (
      <section id="about" className="event-section" aria-labelledby="event-about-heading">
        <SectionHeading index="01 / Why we gather" title="Tools for a more human internet." id="event-about-heading" />
        <div className="event-about-grid">
          <p className="event-large-copy">
            Technology should expand what we can do, without taking away the choices we make.
          </p>
          <div>
            <p>
              User &amp; Agents is a community shaping the future of user-agent systems. We design and
              build software that gives people more agency, control, and choice in their digital lives.
            </p>
            <p>
              In Bengaluru, we are bringing together builders, researchers, designers, and curious
              people working on platforms, protocols, and applications. Expect talks, hands-on
              workshops, and generous room for conversations.
            </p>
            <ExternalLink href={event.links.community} className="event-text-link">
              Meet the community <span aria-hidden="true">↗</span>
            </ExternalLink>
          </div>
        </div>
        <div className="event-themes">
          {event.themes.map((theme) => (
            <article className="event-theme" key={theme.number}>
              <span className="event-theme-index">{theme.number}</span>
              <h3>{theme.title}</h3>
              <p>{theme.description}</p>
            </article>
          ))}
        </div>
      </section>
    ),
    program: (
      <section id="program" className="event-section" aria-labelledby="event-program-heading">
        <SectionHeading index="02 / The program" title="Ideas worth meeting for." id="event-program-heading" />
        <div className="event-program-grid">
          <div className="event-editorial-card">
            <div className="event-card-kicker">Talks &amp; workshops</div>
            <h3>Good conversations start with people showing their work.</h3>
            <p>
              We are putting together a program of thoughtful talks, practical demos, and workshops.
              The schedule will be published here as sessions are confirmed.
            </p>
            {event.links.cfp && (
              <ExternalLink href={event.links.cfp} className="event-outline-button">
                Propose a talk <span aria-hidden="true">↗</span>
              </ExternalLink>
            )}
          </div>
          <div className="event-program-list">
            <h3>Program updates</h3>
            {event.sessions.length > 0 ? (
              <ol className="event-sessions">
                {event.sessions.map((session, index) => (
                  <li key={index}>
                    <time>{session.time}</time>
                    <div>
                      <strong>{session.title}</strong>
                      {session.speaker && <span>{session.speaker}</span>}
                      {session.detail && <p>{session.detail}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="event-coming-soon">
                <span className="event-little-spark" aria-hidden="true">✳</span>
                <p>Speaker and session announcements are coming soon.</p>
                <span>Watch this space.</span>
              </div>
            )}
            {event.speakers.length > 0 && (
              <div className="event-speakers">
                <h3>Speakers</h3>
                <div className="event-speaker-grid">
                  {event.speakers.map((speaker) => (
                    <div key={speaker.name} className="event-speaker">
                      <strong>{speaker.name}</strong>
                      {speaker.role && <span>{speaker.role}</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    ),
    venue: (
      <section id="venue" className="event-section" aria-labelledby="event-venue-heading">
        <SectionHeading index="03 / Find us" title="In the heart of Indiranagar." id="event-venue-heading" />
        <div className="event-venue-panel">
          <div className="event-venue-detail">
            <span className="event-eyebrow">Where we meet</span>
            <h3>{event.venue.name}<span className="event-venue-dot">.</span></h3>
            <p className="event-venue-neighborhood">{event.venue.neighborhood}</p>
            <address>{event.venue.address}</address>
            <ExternalLink href={event.venue.mapsUrl} className="event-outline-button">
              Get directions <span aria-hidden="true">↗</span>
            </ExternalLink>
          </div>
          <div className="event-venue-art" aria-hidden="true">
            <span>12.98° N</span>
            <div className="event-venue-cross">+</div>
            <strong>BLR</strong>
            <span>77.64° E</span>
          </div>
        </div>
      </section>
    ),
    afterparty: event.afterparty ? (
      <section id="afterparty" className="event-section event-afterparty" aria-labelledby="event-afterparty-heading">
        <SectionHeading index="04 / Stay a little longer" title="The conversation continues." id="event-afterparty-heading" />
        <div className="event-afterparty-inner">
          <span className="event-afterparty-symbol" aria-hidden="true">♪</span>
          <div>
            <h3>{event.afterparty.title}</h3>
            <p>{event.afterparty.description}</p>
          </div>
          <span className="event-afterparty-label">After the talks</span>
        </div>
      </section>
    ) : null,
    partners: (
      <section id="partners" className="event-section" aria-labelledby="event-partners-heading">
        <SectionHeading index="05 / Made possible by" title="A community effort." id="event-partners-heading" />
        {event.sponsors.length > 0 && (
          <div className="event-support-group">
            <h3>Sponsors</h3>
            <ul className="event-support-grid">
              {event.sponsors.map((sponsor) => <li key={sponsor}>{sponsor}</li>)}
            </ul>
          </div>
        )}
        {event.partners.length > 0 && (
          <div className="event-support-group">
            <h3>Community partners</h3>
            <ul className="event-support-grid event-partners-grid">
              {event.partners.map((partner) => <li key={partner}>{partner}</li>)}
            </ul>
          </div>
        )}
      </section>
    ),
  };

  return (
    <div className="event-page" style={{ '--event-accent': event.accent } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="event-wrap">
        <header className="event-header">
          <a className="event-identity" href={event.links.community} aria-label="User and Agents community">
            <span className="event-logo">u&amp;a</span>
            <span>User &amp; Agents<span className="event-identity-label"> / {event.city}</span></span>
          </a>
          <nav className="event-navigation" aria-label="Event navigation">
            <a href="#about">About</a>
            <a href="#program">Program</a>
            <a href="#venue">Venue</a>
            <ExternalLink href={event.links.register} className="event-nav-cta">
              Register <span aria-hidden="true">↗</span>
            </ExternalLink>
          </nav>
        </header>

        <div className="event-hero">
          <div className="event-hero-primary">
            <p className="event-eyebrow"><span className="event-live-dot" /> A gathering for user agency</p>
            <h1><span>User &amp; Agents</span><br /><em>{event.city}.</em></h1>
            <p className="event-hero-intro">{event.introduction}</p>
            <div className="event-hero-buttons">
              <ExternalLink href={event.links.register} className="event-primary-button">
                Request to join <span aria-hidden="true">↗</span>
              </ExternalLink>
              {event.links.cfp && <ExternalLink href={event.links.cfp} className="event-secondary-button">Submit a talk <span aria-hidden="true">↗</span></ExternalLink>}
            </div>
            <p className="event-approval-note">Free to attend. Registration is subject to host approval on Luma.</p>
          </div>
          <div className="event-hero-side">
            <div className="event-date-stamp">
              <span className="event-date-top">USER &amp; AGENTS <span>BLR / 01</span></span>
              <div><span className="event-day">{event.day}</span><span className="event-month">{event.month}<br />{event.year}</span></div>
              <span className="event-date-bottom">{event.dateLabel} · {event.startTime}–{event.endTime} IST</span>
            </div>
            <div className="event-location-strip">
              <div><span className="event-info-label">Location</span><strong>{event.venue.name}, {event.venue.neighborhood}</strong></div>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="event-hero-message">
              <span className="event-scribble" aria-hidden="true">✳</span>
              <p>More agency.<br />More choice.<br /><em>More human.</em></p>
            </div>
          </div>
        </div>
        <div className="event-marquee" aria-hidden="true">
          <span>Open platforms</span><span>✳</span><span>Personal computing</span><span>✳</span><span>User-centered AI</span><span>✳</span><span>Real conversations</span>
        </div>
        {event.sectionOrder.map((section) => <div key={section}>{sections[section]}</div>)}
        <div className="event-finale">
          <span className="event-eyebrow">See you in Bengaluru</span>
          <h2>Come build what<br /><em>comes next.</em></h2>
          <ExternalLink href={event.links.register} className="event-primary-button">
            Request to join on Luma <span aria-hidden="true">↗</span>
          </ExternalLink>
          <p>The event is subject to host approval.</p>
        </div>
        <footer className="event-footer">
          <div className="event-footer-top"><span className="event-logo">u&amp;a</span><strong>User &amp; Agents</strong><span>{event.city} / {event.year}</span></div>
          <div className="event-footer-bottom">
            <p>Main talks will be filmed and published after the event.</p>
            <div>
              <ExternalLink href={event.links.community}>Community</ExternalLink>
              <ExternalLink href={event.links.discord}>Discord</ExternalLink>
              <ExternalLink href={event.links.conduct}>Code of conduct</ExternalLink>
              <ExternalLink href={event.links.register}>Luma</ExternalLink>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
