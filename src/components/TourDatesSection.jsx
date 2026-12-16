import { useState } from 'react';
import { VENUES_PERFORMED } from '../data/epkData';
import RevealOnScroll from './RevealOnScroll';

const CITIES = ['All', 'Bhopal', 'Indore', 'Lucknow', 'Raipur', 'Hyderabad', 'Nagpur', 'Delhi', 'Jaipur'];

export default function TourDatesSection() {
  const [cityFilter, setCityFilter] = useState('All');

  const filtered =
    cityFilter === 'All'
      ? VENUES_PERFORMED
      : VENUES_PERFORMED.filter((v) => v.city === cityFilter);

  return (
    <section
      id="tour"
      style={{
        background: 'rgba(18, 22, 16, 0.88)',
        borderBottom: '1px solid var(--hairline)'
      }}
    >
      <div className="epk-container">
        <RevealOnScroll>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1.5rem',
              marginBottom: '2.5rem'
            }}
          >
            <div>
              <span className="ed-kicker">04 — Club &amp; Hospitality Directory</span>
              <h2 className="ed-title" style={{ marginTop: '0.85rem' }}>
                PERFORMED <span style={{ color: 'var(--accent-lime)' }}>AT</span>
              </h2>
            </div>

            <div
              style={{
                background: 'var(--accent-lime)',
                color: '#0f100e',
                padding: '0.45rem 0.95rem',
                fontSize: '0.76rem',
                fontWeight: 800,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                borderRadius: '999px'
              }}
            >
              {VENUES_PERFORMED.length} Venues · 9+ Cities
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={60}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem 1.25rem',
              paddingBottom: '1.5rem',
              marginBottom: '1.5rem',
              borderBottom: '1px solid var(--hairline)'
            }}
          >
            {CITIES.map((city) => {
              const active = cityFilter === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setCityFilter(city)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: active ? '2px solid var(--accent-lime)' : '2px solid transparent',
                    padding: '0.35rem 0',
                    fontSize: '0.78rem',
                    fontWeight: active ? 700 : 500,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: active ? 'var(--accent-lime)' : 'var(--ink-soft)',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease'
                  }}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
              columnGap: '2.75rem'
            }}
          >
            {filtered.map((item, idx) => (
              <div
                key={`${item.venue}-${item.city}`}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: '0.35rem 1rem',
                  padding: '0.95rem 0',
                  borderBottom: '1px solid var(--hairline)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem' }}>
                  <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--accent-lime)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontSize: '0.98rem', fontWeight: 600, color: '#ffffff' }}>
                    {item.venue}
                  </span>
                </div>

                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lime)'
                  }}
                >
                  {item.city}
                </span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
