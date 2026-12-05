'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ChevronRight, Globe, HardDrive, Shield, Zap, Terminal, Play } from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'
import { useEffect, useState } from 'react'

export default function WebHostingPage() {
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
                                <Globe size={14} color="#007bff" />
                                cPanel Web Hosting
                            </div>
                            <h1 style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                fontWeight: '900',
                                lineHeight: 1.1,
                                margin: '0 0 20px 0',
                                letterSpacing: '-1px',
                                color: '#fff',
                            }}>
                                Web <span style={{ background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Hosting</span><br />
                                for Everyone
                            </h1>
                            <p style={{
                                fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                                color: '#a0a0b0',
                                lineHeight: 1.7,
                                maxWidth: '500px',
                                marginBottom: '32px',
                            }}>
                                cPanel optimized hosting with SSD storage, free SSL, and one-click installs. Perfect for websites, blogs, and small businesses.
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <Link href="https://store.royalweb.in/index.php?rp=/store/web-hosting" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '14px 32px', fontSize: '0.95rem', fontWeight: '700' }}>
                                    Order Now <ChevronRight size={18} />
                                </Link>
                                <Link href="/contact" className="btn-secondary" style={{ padding: '14px 32px', fontSize: '0.95rem' }}>
                                    Talk to Expert
                                </Link>
                            </div>
                            <div style={{ marginTop: '32px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Shield size={16} color="#22c55e" />
                                    <span>Free SSL</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Play size={16} color="#22c55e" />
                                    <span>99.99% Uptime</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Terminal size={16} color="#22c55e" />
                                    <span>cPanel Included</span>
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
                                    background: 'url(/images/covers/webhost.png)',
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
                                        Instant Setup
                                    </div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        Under 60s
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
                            Everything <span style={{ color: '#007bff' }}>Included</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            All the tools you need to launch your website today.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                        {[
                            { icon: <Globe size={28} color="#007bff" />, title: 'cPanel Included', desc: 'Industry-standard control panel for easy management.' },
                            { icon: <HardDrive size={28} color="#007bff" />, title: 'SSD Storage', desc: 'Fast SSD storage for quick website loading.' },
                            { icon: <Shield size={28} color="#007bff" />, title: 'Free SSL', desc: 'Secure your website with free HTTPS certificate.' },
                            { icon: <Zap size={28} color="#007bff" />, title: 'One-Click Installs', desc: 'WordPress, Joomla, and more in one click.' },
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
                            Affordable <span style={{ color: '#007bff' }}>Plans</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Hosting plans for every budget.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                        {[
                            { plan: 'Starter', price: 99, popular: false, specs: '1 Website · 2 GB RAM', features: ['10 GB SSD', 'Free SSL', 'cPanel', 'Weekly Backup', '1 Email Account'], cta: 'Order Now' },
                            { plan: 'Standard', price: 199, popular: true, specs: '5 Websites · 4 GB RAM', features: ['50 GB SSD', 'Free SSL', 'cPanel', 'Daily Backup', '5 Email Accounts'], cta: 'Order Now' },
                            { plan: 'Pro', price: 349, popular: false, specs: '10 Websites · 8 GB RAM', features: ['100 GB SSD', 'Free SSL', 'cPanel', 'Daily Backup', '10 Email Accounts'], cta: 'Order Now' },
                            { plan: 'Enterprise', price: 599, popular: false, specs: 'Unlimited · 16 GB RAM', features: ['200 GB SSD', 'Free SSL', 'cPanel', 'Daily Backup', 'Unlimited Email'], cta: 'Order Now' },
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
                                <Link href="https://store.royalweb.in/index.php?rp=/store/web-hosting" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontWeight: '700' }}>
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
                            Ready to <span style={{ color: '#fff' }}>Launch?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', maxWidth: '600px', margin: 0 }}>
                            Start your website today with cPanel hosting from Royal Tech Development.
                        </p>
                        <Link href="https://store.royalweb.in/index.php?rp=/store/web-hosting" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '14px 32px', fontWeight: '700', boxShadow: 'none' }}>
                            Get Started Today
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}