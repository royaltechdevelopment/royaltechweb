'use client'

import { Activity, Shield, Server, Globe } from 'lucide-react'
import Link from 'next/link'

export default function StatusPage() {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Network <span style={{ color: '#007bff' }}>Status</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Real-time status of our infrastructure.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <StatusCard icon={<Activity size={32} color="#00b67a" />} title="All Systems Operational" status="Operational" color="#00b67a" desc="All services running normally." />
                <StatusCard icon={<Shield size={32} color="#007bff" />} title="DDoS Protection" status="Active" color="#007bff" desc="Network mitigation active." />
                <StatusCard icon={<Server size={32} color="#5d2df5" />} title="Game Nodes" status="Online" color="#5d2df5" desc="All game nodes accepting connections." />
                <StatusCard icon={<Globe size={32} color="#3d37f5" />} title="Website & API" status="Online" color="#3d37f5" desc="Endpoints responding normally." />
            </div>

            <div style={{
                marginTop: '60px',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                    Need Help? <span style={{ color: '#007bff' }}>Contact Support</span>
                </h2>
                <p style={{ color: '#a0a0b0', marginBottom: '30px', maxWidth: '500px', margin: '0 auto' }}>
                    Experiencing issues? Open a support ticket.
                </p>
                <a href="https://store.royalweb.in/contact.php" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                    Open Ticket
                </a>
            </div>
        </div>
    )
}

function StatusCard({ icon, title, status, color, desc }) {
    return (
        <div style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ color }}>{icon}</div>
                <span style={{ fontSize: '0.8rem', fontWeight: '800', textTransform: 'uppercase', color, background: `${color}20`, padding: '4px 10px', borderRadius: '20px' }}>{status}</span>
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{title}</h3>
            <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{desc}</p>
        </div>
    )
}
