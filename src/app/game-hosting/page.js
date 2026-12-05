'use client'

import { motion } from 'framer-motion'
import { Gamepad2, ChevronRight, Zap, Shield, Play, Terminal } from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'
import { useEffect, useState } from 'react'

export default function GameHostingPage() {
    const { formatPrice } = useCurrency()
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
                                <Gamepad2 size={14} color="#007bff" />
                                Game Server Hosting
                            </div>
                            <h1 style={{
                                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                                fontWeight: '900',
                                lineHeight: 1.1,
                                margin: '0 0 20px 0',
                                letterSpacing: '-1px',
                                color: '#fff',
                            }}>
                                Game <span style={{ background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Hosting</span><br />
                                Lag-Free
                            </h1>
                            <p style={{
                                fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                                color: '#a0a0b0',
                                lineHeight: 1.7,
                                maxWidth: '500px',
                                marginBottom: '32px',
                            }}>
                                Deploy Minecraft, Rust, FiveM (GTA V), and more. Optimized for gamers with ultra-low latency, 20 TPS performance, and one-click modpack installation.
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <Link href="/minecraft" className="btn-primary" style={{ padding: '14px 32px', fontSize: '0.95rem', fontWeight: '700' }}>
                                    Minecraft <ChevronRight size={18} />
                                </Link>
                                <Link href="/rust" className="btn-secondary" style={{ padding: '14px 32px', fontSize: '0.95rem' }}>
                                    Rust Servers
                                </Link>
                            </div>
                            <div style={{ marginTop: '32px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Shield size={16} color="#22c55e" />
                                    <span>DDoS Protected</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Play size={16} color="#22c55e" />
                                    <span>20 TPS Performance</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem' }}>
                                    <Zap size={16} color="#22c55e" />
                                    <span>One-Click Modpacks</span>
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
                                    background: 'url(/images/covers/minecraft.png)',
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
                                        Game Servers
                                    </div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        20 TPS
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Supported Games */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px', color: '#fff' }}>
                            Supported <span style={{ color: '#007bff' }}>Games</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Host your favorite games with premium hardware and 24/7 support.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                        {[
                            { id: 1, name: 'Minecraft', price: 140, href: '/minecraft', desc: 'Vanilla & Modpacks', img: '/images/covers/minecraft.png' },
                            { id: 2, name: 'Rust', price: 140, href: '/rust', desc: 'High Performance Survival', img: '/images/covers/1.webp' },
                            { id: 3, name: 'FiveM (GTA V)', price: 140, href: '/gta5', desc: 'FiveM Roleplay Servers', img: '/images/covers/2.webp' },
                            { id: 4, name: 'Palworld', price: null, href: '#', desc: 'Coming Soon', img: '/images/covers/palword.png' },
                            { id: 5, name: 'ARK: Survival', price: null, href: '#', desc: 'Coming Soon', img: '/images/covers/3.webp' },
                            { id: 6, name: 'Valorant', price: null, href: '#', desc: 'Coming Soon', img: '/images/covers/4.webp' },
                        ].map((g) => (
                            <motion.div
                                key={g.id}
                                whileHover={{ y: -5 }}
                                style={{
                                    background: 'rgba(255,255,255,0.02)',
                                    borderRadius: '24px',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    overflow: 'hidden',
                                    transition: 'all 0.3s',
                                    display: 'flex',
                                    flexDirection: 'column',
                                }}
                            >
                                <div style={{ position: 'relative', height: '160px' }}>
                                    <img src={g.img} alt={g.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
                                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }} />
                                    <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', padding: '16px' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff' }}>{g.name}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#888', marginTop: '4px' }}>{g.desc}</div>
                                    </div>
                                </div>
                                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    {g.price ? (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#007bff' }}>{formatPrice(g.price)} /mo</div>
                                            <Link href={g.href} className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem', fontWeight: '700' }}>
                                                Order Now <ChevronRight size={14} />
                                            </Link>
                                        </div>
                                    ) : (
                                        <div style={{ color: '#888', fontSize: '0.9rem', textAlign: 'center' }}>Coming Soon</div>
                                    )}
                                </div>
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
                            Ready to <span style={{ color: '#fff' }}>Play?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', maxWidth: '600px', margin: 0 }}>
                            Start your game server today with Royal Tech Development.
                        </p>
                        <Link href="/minecraft" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '14px 32px', fontWeight: '700', boxShadow: 'none' }}>
                            Start Your Server
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}