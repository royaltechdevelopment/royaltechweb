'use client'

import Link from 'next/link'
import { Shield, Zap, Globe, Lock } from 'lucide-react'

export default function DDoSProtectionPage() {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Enterprise <span style={{ color: '#007bff' }}>DDoS Protection</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Multi-Tbps DDoS mitigation for your infrastructure.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                <FeatureCard icon={<Shield size={32} color="#007bff" />} title="Multi-Tbps Mitigation" desc="Absorb attacks of any size." />
                <FeatureCard icon={<Zap size={32} color="#5d2df5" />} title="Instant Detection" desc="AI-powered traffic analysis." />
                <FeatureCard icon={<Globe size={32} color="#3d37f5" />} title="Global Scrubbing" desc="Edge scrubbing worldwide." />
                <FeatureCard icon={<Lock size={32} color="#00b67a" />} title="No Extra Cost" desc="Included on all plans." />
            </div>

            <div style={{
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                    Protect Your <span style={{ color: '#007bff' }}>Server</span>
                </h2>
                <p style={{ color: '#a0a0b0', marginBottom: '30px', maxWidth: '500px', margin: '0 auto' }}>
                    Enterprise DDoS protection included out of the box.
                </p>
                <Link href="/vps" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                    Deploy Protected Server
                </Link>
            </div>
        </div>
    )
}

function FeatureCard({ icon, title, desc }) {
    return (
        <div style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ color: '#007bff', width: '48px', height: '48px', background: 'rgba(0,123,255,0.1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{title}</h3>
            <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{desc}</p>
        </div>
    )
}
