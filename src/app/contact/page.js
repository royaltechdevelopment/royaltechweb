'use client'

import Link from 'next/link'
import { Mail, MessagesSquare, Ticket, Clock, MapPin } from 'lucide-react'

export default function ContactPage() {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Contact <span style={{ color: '#007bff' }}>Us</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Have questions? Reach out through any channel below.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                <ContactCard icon={<MessagesSquare size={32} color="#007bff" />} title="Live Chat" desc="Instant help from our team, 24/7." action={<Link href="/contact" className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>Start Chat</Link>} />
                <ContactCard icon={<Ticket size={32} color="#007bff" />} title="Submit Ticket" desc="Detailed technical support for complex issues." action={<a href="https://store.royalweb.in/contact.php" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>Open Ticket</a>} />
                <ContactCard icon={<DiscordIcon size={32} color="#5865F2" />} title="Discord Community" desc="Join our community for support and announcements." action={<a href="https://discord.gg/j6CZhqgHRy" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>Join Discord</a>} />
            </div>

            <div style={{
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                    Billing & Account <span style={{ color: '#007bff' }}>Support</span>
                </h2>
                <p style={{ color: '#a0a0b0', marginBottom: '30px', maxWidth: '500px', margin: '0 auto' }}>
                    For billing inquiries, visit our billing area.
                </p>
                <a href="https://store.royalweb.in/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                    Visit Billing Area
                </a>
            </div>
        </div>
    )
}

function ContactCard({ icon, title, desc, action }) {
    return (
        <div style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ color: '#007bff', width: '48px', height: '48px', background: 'rgba(0,123,255,0.1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{title}</h3>
            <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{desc}</p>
            {action}
        </div>
    )
}

function DiscordIcon({ size = 20, color = 'currentColor' }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12h.01M15 12h.01M7.5 7.5c3.5-1 5.5-1 9 0a10 10 0 0 1 5 13 11 11 0 0 1-9.5 2 11 11 0 0 1-9.5-2 10 10 0 0 1 5-13z" />
        </svg>
    )
}
