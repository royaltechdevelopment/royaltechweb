'use client'

import { motion } from 'framer-motion'
import { Activity, Shield, Globe, Server } from 'lucide-react'
import Link from 'next/link'

const locations = [
    { name: 'USA - East Coast', ip: '34.31.169.2', status: 'online', latency: '42ms' },
    { name: 'India - Mumbai', ip: '138.252.100.1', status: 'online', latency: '12ms' },
    { name: 'Singapore - Asia Pacific', ip: '51.79.177.117', status: 'online', latency: '68ms' },
]

export default function StatusPage() {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Network <span style={{ color: '#007bff' }}>Status</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Real-time status of our datacenter locations worldwide.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                {locations.map((loc) => (
                    <div key={loc.name} style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: loc.status === 'online' ? '#22c55e' : '#ef4444', boxShadow: loc.status === 'online' ? '0 0 10px #22c55e' : 'none' }} />
                            <div>
                                <div style={{ fontWeight: '800', color: '#fff', fontSize: '1.1rem' }}>{loc.name}</div>
                                <div style={{ color: '#888', fontSize: '0.85rem', fontFamily: 'monospace' }}>{loc.ip}</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: '#007bff', fontWeight: '800' }}>{loc.status.toUpperCase()}</span>
                            <span style={{ color: '#a0a0b0', fontSize: '0.9rem' }}>{loc.latency}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                <FeatureCard icon={<Activity size={32} color="#007bff" />} title="Uptime: 99.99%" desc="All systems operational across all locations." />
                <FeatureCard icon={<Shield size={32} color="#22c55e" />} title="DDoS Mitigation" desc="Active protection on all nodes." />
                <FeatureCard icon={<Globe size={32} color="#5d2df5" />} title="Global Edge" desc="USA · India · Singapore routing." />
                <FeatureCard icon={<Server size={32} color="#3d37f5" />} title="Hardware Health" desc="All nodes running on enterprise hardware." />
            </div>

            <div style={{
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                    Need <span style={{ color: '#007bff' }}>Support?</span>
                </h2>
                <p style={{ color: '#a0a0b0', marginBottom: '30px', maxWidth: '500px', margin: '0 auto' }}>
                    If you're experiencing issues, open a ticket or join our Discord for instant help.
                </p>
                <Link href="/contact" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                    Contact Support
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
