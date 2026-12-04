'use client'

import Link from 'next/link'
import { Server, HardDrive, Cpu, Zap } from 'lucide-react'

export default function DedicatedServersPage() {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Dedicated <span style={{ color: '#007bff' }}>Servers</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Bare metal power for demanding workloads.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                <FeatureCard icon={<Server size={32} color="#007bff" />} title="Bare Metal" desc="No virtualization overhead." />
                <FeatureCard icon={<HardDrive size={32} color="#5d2df5" />} title="NVMe Storage" desc="Enterprise RAID storage." />
                <FeatureCard icon={<Cpu size={32} color="#3d37f5" />} title="Latest CPUs" desc="Intel Xeon & AMD EPYC." />
                <FeatureCard icon={<Zap size={32} color="#00b67a" />} title="Root Access" desc="Full server control." />
            </div>

            <div style={{
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                    Request a <span style={{ color: '#007bff' }}>Dedicated Server</span>
                </h2>
                <p style={{ color: '#a0a0b0', marginBottom: '30px', maxWidth: '500px', margin: '0 auto' }}>
                    Custom configurations for enterprise workloads.
                </p>
                <Link href="/contact" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                    Contact Sales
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
