'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ChevronRight, Zap, Shield, Globe, HardDrive } from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'

export default function RustPage() {
    const { formatPrice, currencyRates, currency } = useCurrency()

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
                <div>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                        Rust <span style={{ color: '#007bff' }}>Hosting</span>
                    </h1>
                    <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                        High-performance Rust survival servers with fast SSD storage and DDoS protection.
                    </p>
                </div>
                <Link href="https://store.royalweb.in/index.php?rp=/store/rust-hosting" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '12px 28px' }}>
                    Order Now <ChevronRight size={18} />
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                <RustFeature icon={<Zap size={24} />} title="Instant Setup" desc="Deploy in under 60 seconds." />
                <RustFeature icon={<HardDrive size={24} />} title="NVMe Storage" desc="Pure performance SSDs." />
                <RustFeature icon={<Shield size={24} />} title="DDoS Protected" desc="Keep your server online." />
                <RustFeature icon={<Globe size={24} />} title="Low Latency" desc="Optimized for Rust players." />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                {[
                    { plan: 'Starter', price: 299, popular: false, specs: '4 GB RAM · 2 vCPU', features: ['20 GB SSD', '25 Slots', '1 Port', 'DDoS Protect'] },
                    { plan: 'Standard', price: 549, popular: true, specs: '8 GB RAM · 4 vCPU', features: ['50 GB SSD', '50 Slots', '2 Ports', 'DDoS Protect'] },
                    { plan: 'Pro', price: 849, popular: false, specs: '16 GB RAM · 8 vCPU', features: ['100 GB SSD', '100 Slots', '4 Ports', 'DDoS Protect'] },
                    { plan: 'Enterprise', price: 1499, popular: false, specs: '32 GB RAM · 16 vCPU', features: ['200 GB SSD', '200 Slots', '8 Ports', 'DDoS Protect'] },
                ].map((p, idx) => (
                    <RustCard key={idx} p={p} formatPrice={formatPrice} currencyRates={currencyRates} currency={currency} />
                ))}
            </div>
        </div>
    )
}

function RustFeature({ icon, title, desc }) {
    return (
        <div style={{ padding: '28px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ color: '#007bff', marginBottom: '12px' }}>{icon}</div>
            <h4 style={{ fontWeight: '800', color: '#fff', marginBottom: '8px' }}>{title}</h4>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>{desc}</p>
        </div>
    )
}

function RustCard({ p, formatPrice, currencyRates, currency }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
                padding: '40px 32px',
                borderRadius: '28px',
                background: p.popular ? 'linear-gradient(135deg, rgba(0,123,255,0.2) 0%, rgba(0,0,0,0.3) 100%)' : 'rgba(255,255,255,0.02)',
                border: p.popular ? '1px solid rgba(0,123,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
            }}
        >
            {p.popular && (
                <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: '#007bff',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: '800',
                    padding: '4px 10px',
                    borderRadius: '50px',
                }}>
                    POPULAR
                </div>
            )}
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '10px' }}>{p.plan}</h3>
            <div style={{ fontSize: '2.4rem', fontWeight: '900', color: '#fff', marginBottom: '4px' }}>
                {formatPrice(p.price)}
                <span style={{ fontSize: '1rem', color: '#a0a0b0', fontWeight: '500' }}>{currencyRates[currency]?.suffix || '/mo'}</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '24px' }}>{p.specs}</div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px', flex: 1 }}>
                {p.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c0c0c0', fontSize: '0.9rem' }}>
                        <CheckCircle2 size={14} color="#007bff" />
                        {f}
                    </li>
                ))}
            </ul>
            <a href="https://store.royalweb.in/index.php?rp=/store/rust-hosting" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                Get Started <ChevronRight size={18} />
            </a>
        </motion.div>
    )
}
