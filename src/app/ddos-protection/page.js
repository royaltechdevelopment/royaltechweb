'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ChevronRight, Shield, Zap, Globe, Lock, Terminal, Play } from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'
import { useEffect, useState } from 'react'

export default function DDoSProtectionPage() {
    const { formatPrice, currencyRates, currency } = useCurrency()
    const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 900)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 900)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            {/* Gradient Hero */}
            <section style={{
                position: 'relative',
                padding: '100px 20px 60px',
                background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 100%)',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 0,
                    background: 'radial-gradient(circle at 20% 30%, rgba(0,123,255,0.15) 0%, transparent 50%)',
                }} />
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '32px' : '60px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div>
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                background: 'rgba(0, 123, 255, 0.1)',
                                border: '1px solid rgba(0, 123, 255, 0.2)',
                                padding: '8px 16px',
                                borderRadius: '50px',
                                fontSize: '12px',
                                fontWeight: '700',
                                color: '#007bff',
                                marginBottom: '24px',
                                width: 'fit-content',
                            }}>
                                <Shield size={14} color="#007bff" />
                                Enterprise Security
                            </div>
                            <h1 style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                fontWeight: '900',
                                lineHeight: 1.1,
                                margin: '0 0 20px 0',
                                letterSpacing: '-1px',
                                color: '#fff',
                            }}>
                                DDoS <span style={{ background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Protection</span><br />
                                Enterprise Grade
                            </h1>
                            <p style={{
                                fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                                color: '#a0a0b0',
                                lineHeight: 1.7,
                                maxWidth: '500px',
                                marginBottom: '32px',
                            }}>
                                Multi-Tbps DDoS mitigation for your infrastructure. Keep your servers online even during the largest attacks with enterprise-grade protection.
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <Link href="https://store.royalweb.in/index.php?rp=/store/ddos-protection" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '14px 32px', fontSize: '0.95rem', fontWeight: '700' }}>
                                    Order Now <ChevronRight size={18} />
                                </Link>
                                <Link href="/contact" className="btn-secondary" style={{ padding: '14px 32px', fontSize: '0.95rem' }}>
                                    Talk to Expert
                                </Link>
                            </div>
                            <div style={{ marginTop: '32px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Shield size={16} color="#22c55e" />
                                    <span>Multi-Tbps Mitigation</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Play size={16} color="#22c55e" />
                                    <span>99.99% Uptime</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Terminal size={16} color="#22c55e" />
                                    <span>Included Free</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '450px',
                                height: '400px',
                                background: 'linear-gradient(135deg, rgba(0,123,255,0.2) 0%, rgba(0,0,0,0.4) 100%)',
                                borderRadius: '32px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                overflow: 'hidden',
                                boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6)',
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    opacity: 0.3,
                                    background: 'url(/images/shield.png)',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }} />
                                <div style={{
                                    position: 'absolute',
                                    bottom: '20px',
                                    left: '20px',
                                    right: '20px',
                                    background: 'rgba(0, 0, 0, 0.6)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '16px',
                                    padding: '16px',
                                }}>
                                    <div style={{ color: '#888', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                                        Network Security
                                    </div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        DDoS Protected
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px', color: '#fff' }}>
                            Protection <span style={{ color: '#007bff' }}>Features</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Enterprise-grade DDoS mitigation for all your infrastructure.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                        {[
                            { icon: <Shield size={28} color="#007bff" />, title: 'Multi-Tbps Mitigation', desc: 'Absorb attacks of any size with our global scrubbing network.' },
                            { icon: <Zap size={28} color="#5d2df5" />, title: 'Instant Detection', desc: 'AI-powered traffic analysis detects attacks in milliseconds.' },
                            { icon: <Globe size={28} color="#3d37f5" />, title: 'Global Scrubbing', desc: 'Edge scrubbing worldwide for lowest latency protection.' },
                            { icon: <Lock size={28} color="#00b67a" />, title: 'No Extra Cost', desc: 'DDoS protection included on all plans at no additional charge.' },
                        ].map((f, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                style={{ padding: '32px', background: 'rgba(255,255,255,0.03)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'all 0.3s' }}
                            >
                                <div style={{ width: '56px', height: '56px', background: 'rgba(0,123,255,0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {f.icon}
                                </div>
                                <h4 style={{ fontWeight: '800', color: '#fff', margin: 0, fontSize: '1.1rem' }}>{f.title}</h4>
                                <p style={{ color: '#a0a0b0', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing */}
            <section style={{ padding: '80px 20px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px', color: '#fff' }}>
                            Protection <span style={{ color: '#007bff' }}>Plans</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Choose the right DDoS protection plan for your needs.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                        {[
                            { plan: 'Starter', price: 99, popular: false, specs: '100 Gbps · 1 IP', features: ['DDoS Protect', 'IP Hidden', 'Basic Monitoring', 'Email Support'], cta: 'Order Now' },
                            { plan: 'Standard', price: 299, popular: true, specs: '500 Gbps · 3 IPs', features: ['DDoS Protect', 'IP Hidden', 'Advanced Monitoring', 'Priority Support'], cta: 'Order Now' },
                            { plan: 'Pro', price: 599, popular: false, specs: '1 Tbps · 5 IPs', features: ['DDoS Protect', 'IP Hidden', '24/7 Monitoring', 'Dedicated Support'], cta: 'Order Now' },
                            { plan: 'Enterprise', price: 999, popular: false, specs: 'Multi-Tbps · 10 IPs', features: ['DDoS Protect', 'IP Hidden', '24/7 Monitoring', 'Account Manager'], cta: 'Order Now' },
                        ].map((p, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                style={{
                                    padding: '40px 32px',
                                    borderRadius: '32px',
                                    background: p.popular ? 'linear-gradient(135deg, rgba(0,123,255,0.25) 0%, rgba(0,0,0,0.4) 100%)' : 'rgba(255,255,255,0.02)',
                                    border: p.popular ? '1px solid rgba(0,123,255,0.4)' : '1px solid rgba(255,255,255,0.05)',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'all 0.3s',
                                }}
                            >
                                {p.popular && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '-12px',
                                        left: '50%',
                                        transform: 'translateX(-50%)',
                                        background: '#007bff',
                                        color: '#fff',
                                        fontSize: '11px',
                                        fontWeight: '800',
                                        padding: '4px 16px',
                                        borderRadius: '50px',
                                        boxShadow: '0 4px 14px rgba(0,123,255,0.4)',
                                    }}>
                                        MOST POPULAR
                                    </div>
                                )}
                                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '8px', color: '#fff' }}>{p.plan}</h3>
                                <div style={{ fontSize: '3rem', fontWeight: '900', color: '#fff', marginBottom: '4px' }}>
                                    {formatPrice(p.price)}
                                    <span style={{ fontSize: '1rem', color: '#a0a0b0', fontWeight: '500' }}>{currencyRates[currency]?.suffix || '/mo'}</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '24px' }}>{p.specs}</div>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px', flex: 1, listStyle: 'none', padding: 0 }}>
                                    {p.features.map((f, i) => (
                                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c0c0c0', fontSize: '0.9rem' }}>
                                            <CheckCircle2 size={14} color="#007bff" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="https://store.royalweb.in/index.php?rp=/store/ddos-protection" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontWeight: '700' }}>
                                    {p.cta} <ChevronRight size={16} />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{
                padding: '80px 20px',
                background: 'linear-gradient(135deg, #007bff 0%, #5d2df5 100%)',
                borderRadius: '32px',
                margin: '60px 20px',
                overflow: 'hidden',
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 10 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', margin: 0 }}>
                            Protect Your <span style={{ color: '#fff' }}>Server</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', maxWidth: '600px', margin: 0 }}>
                            Get enterprise DDoS protection included with Royal Tech Development.
                        </p>
                        <Link href="https://store.royalweb.in/index.php?rp=/store/ddos-protection" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '14px 32px', fontWeight: '700', boxShadow: 'none' }}>
                            Get Protected Today
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}