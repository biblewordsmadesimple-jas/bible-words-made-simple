import { Link } from 'react-router-dom'

const footerLinks = {
  Explore: [
    { label: 'Bible Dictionary', to: '/bible-dictionary' },
    { label: 'Devotionals', to: '/devotionals' },
    { label: 'Resources', to: '/resources' },
    { label: 'Shop', to: '/shop' },
  ],
  About: [
    { label: 'Our Story', to: '/about' },
    { label: 'Statement of Faith', to: '/about#faith' },
    { label: 'Meet the Founder', to: '/about#founder' },
    { label: 'Contact', to: '/contact' },
  ],
  Connect: [
    { label: 'Newsletter', to: '/contact' },
    { label: 'Facebook', to: '#' },
    { label: 'Instagram', to: '#' },
    { label: 'Prayer Request', to: '/contact#prayer' },
  ],
}

export function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--color-navy)',
      color: '#fff',
      padding: '60px 24px 30px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '40px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              color: 'var(--color-gold)',
              marginBottom: '12px',
            }}>
              Bible Words Made Simple
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.85rem',
              color: 'rgba(255,255,255,0.65)',
              lineHeight: 1.7,
            }}>
              Helping new believers understand God's Word — one word at a time.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '16px',
              }}>
                {heading}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.7)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-gold)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', textAlign: 'center' }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            color: 'rgba(255,255,255,0.4)',
          }}>
            © {new Date().getFullYear()} Bible Words Made Simple. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
