'use client'

import Link from 'next/link'
import { Gamepad2, CheckCircle2, ChevronRight } from 'lucide-react'
import { useCurrency } from '@/context/CurrencyContext'

export default function GTA5Page() {
    const { formatPrice, currencyRates, currency } = useCurrency()

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Grand Theft Auto V <span style={{ color: '#007bff' }}>Hosting</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    FiveM roleplay servers with high-performance hardware.
                </p>
            </div>

            {/* GTA5 Image */}
            <div style={{ maxWidth: '1200px', margin: '0 auto 80px', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '300px',
                    background: 'linear-gradient(135deg, rgba(0, 123, 255, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%)',
                    borderRadius: '30px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                }}>
                    <img
                        src="/images/gta5.png"
                        alt="GTA V Hosting"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
                        onError={(e) => { e.target.src = '/images/vps12.png' }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: '30px',
                        left: '30px',
                        background: 'rgba(0, 0, 0, 0.6)',
                        padding: '20px 30px',
                        borderRadius: '16px',
                        backdropFilter: 'blur(4px)',
                    }}>
                        <div style={{ color: '#888', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                            Game Hosting
                        </div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>
                            GTA V / FiveM
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {[
                    { plan: 'Starter', price: 140, popular: false, specs: '4 GB RAM · 120% CPU', features: ['10 GB SSD', '1 Slot', '1 Port'] },
                    { plan: 'Standard', price: 280, popular: true, specs: '8 GB RAM · 225% CPU', features: ['20 GB SSD', '2 Slots', '2 Ports'] },
                    { plan: 'Pro', price: 420, popular: false, specs: '12 GB RAM · 300% CPU', features: ['40 GB SSD', '3 Slots', '3 Ports'] },
                    { plan: 'Elite', price: 560, popular: false, specs: '16 GB RAM · 400% CPU', features: ['60 GB SSD', '4 Slots', '4 Ports'] },
                ].map((p, idx) => (
                    <GTA5Card key={idx} p={p} formatPrice={formatPrice} currencyRates={currencyRates} currency={currency} />
                ))}
            </div>
        </div>
    )
}

function GTA5Card({ p, formatPrice, currencyRates, currency }) {
    return (
        <div style={{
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
            <a href="https://store.royalweb.in/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                Get Started <ChevronRight size={18} />
            </a>
        </div>
    )
}
