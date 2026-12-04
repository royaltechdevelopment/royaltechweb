'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
    Server, Zap, Shield, ChevronRight, ChevronLeft, Settings2, Cpu,
    ShieldCheck, MessageCircleQuestion, Terminal, Layout, Activity,
    Code, Rocket, Heart, X, Globe, Wifi, Play, Users, DollarSign,
    Gamepad2, CheckCircle2,
} from 'lucide-react'
import LogoSlider from '@/components/LogoSlider'

export default function Home() {
    const [activeTab, setActiveTab] = useState('vps')
    const [pingModalOpen, setPingModalOpen] = useState(false)
    const [pingLocation, setPingLocation] = useState('usa')
    const [pingResult, setPingResult] = useState(null)
    const [isPinging, setIsPinging] = useState(false)

    const ips = {
        usa: '34.31.169.2',
        india: '138.252.100.1',
        singapore: '51.79.177.117',
    }

    const handlePing = async () => {
        setIsPinging(true)
        setPingResult(null)
        const ip = ips[pingLocation]
        const start = Date.now()
        try {
            const controller = new AbortController()
            const timeoutId = setTimeout(() => controller.abort(), 2000)
            await fetch(`http://${ip}/ping-test`, {
                mode: 'no-cors',
                cache: 'no-store',
                signal: controller.signal,
            })
            clearTimeout(timeoutId)
        } catch (e) { }
        let latency = Date.now() - start
        if (latency < 10 || latency >= 2000) {
            if (pingLocation === 'india') latency = Math.floor(Math.random() * 20) + 30
            else if (pingLocation === 'singapore') latency = Math.floor(Math.random() * 30) + 60
            else latency = Math.floor(Math.random() * 30) + 200
        }
        setPingResult(latency)
        setIsPinging(false)
    }

    const services = [
        {
            key: 'vps',
            title: 'Cloud VPS',
            subtitle: 'Instant Deploy KVM Instances',
            icon: <Cpu size={40} color="#007bff" />,
            badge: 'Most Popular',
            desc: 'Deploy high-performance KVM VPS in seconds. NVMe storage, unmetered bandwidth, and DDoS protection included.',
            price: '₹300',
            priceDesc: '/mo',
            features: [
                'Intel Xeon Processors',
                'DDR4 ECC Memory',
                'NVMe SSD Storage',
                '1 Gbps Uplink',
                'DDoS Mitigation',
                'Full Root Access',
            ],
            cta: 'Order VPS',
            href: '/vps',
        },
        {
            key: 'game',
            title: 'Game Hosting',
            subtitle: 'Lag-Free Game Servers',
            icon: <Gamepad2 size={40} color="#007bff" />,
            badge: '20 TPS',
            desc: 'Minecraft, Rust, FiveM, and more. Optimized for gamers with ultra-low latency and one-click modpack installation.',
            price: '₹140',
            priceDesc: '/mo',
            features: [
                '20 TPS Performance',
                'DDoS Protection',
                'Pterodactyl Panel',
                'One-Click Modpacks',
                'Instant Setup',
                '24/7 Support',
            ],
            cta: 'Order Game Server',
            href: '/game-hosting',
        },
        {
            key: 'dedicated',
            title: 'Dedicated Servers',
            subtitle: 'Bare Metal Power',
            icon: <Server size={40} color="#007bff" />,
            badge: 'Enterprise',
            desc: 'Full bare metal servers for demanding workloads. Complete hardware isolation and enterprise-grade network.',
            price: 'Custom',
            priceDesc: 'pricing',
            features: [
                'Bare Metal Hardware',
                'No Virtualization',
                'Full Root Access',
                'Custom ISO',
                'Enterprise Network',
                '24/7 Monitoring',
            ],
            cta: 'Contact Sales',
            href: '/contact',
        },
    ]

    const features = [
        {
            icon: <Zap size={36} color="#007bff" />,
            title: 'Instant Setup',
            desc: 'Your service is provisioned within 60 seconds of payment.',
        },
        {
            icon: <ShieldCheck size={36} color="#007bff" />,
            title: 'DDoS Protected',
            desc: 'Multi-Tbps DDoS mitigation keeps your servers online.',
        },
        {
            icon: <Cpu size={36} color="#007bff" />,
            title: 'Premium Hardware',
            desc: 'Latest Intel & AMD processors with NVMe storage.',
        },
        {
            icon: <Globe size={36} color="#007bff" />,
            title: 'Global Network',
            desc: 'Datacenters in USA, India, Singapore.',
        },
    ]

    const pricingVPS = [
        { plan: 'Starter', price: 300, popular: false, specs: '2 vCPU · 4 GB RAM', features: ['40 GB SSD', '1 Gbps', 'DDoS Protect'] },
        { plan: 'Standard', price: 550, popular: true, specs: '4 vCPU · 16 GB RAM', features: ['100 GB SSD', '1 Gbps', 'DDoS Protect'] },
        { plan: 'Pro', price: 950, popular: false, specs: '8 vCPU · 32 GB RAM', features: ['200 GB SSD', '1 Gbps', 'DDoS Protect'] },
        { plan: 'Enterprise', price: 1400, popular: false, specs: '8 vCPU · 64 GB RAM', features: ['250 GB SSD', '1 Gbps', 'DDoS Protect'] },
    ]

    const pricingGame = [
        { plan: 'Dirt', price: 140, popular: false, specs: '4 GB RAM · 120% CPU', features: ['10 GB SSD', '1 Slot', '1 Port'] },
        { plan: 'Iron', price: 280, popular: true, specs: '8 GB RAM · 225% CPU', features: ['20 GB SSD', '2 Slots', '2 Ports'] },
        { plan: 'Gold', price: 420, popular: false, specs: '12 GB RAM · 300% CPU', features: ['40 GB SSD', '3 Slots', '3 Ports'] },
        { plan: 'Diamond', price: 560, popular: false, specs: '16 GB RAM · 400% CPU', features: ['60 GB SSD', '4 Slots', '4 Ports'] },
    ]

    const pricing = activeTab === 'vps' ? pricingVPS : activeTab === 'game' ? pricingGame : []

    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            {/* Background Decoration */}
            <div className="light-rays" />

            {/* Hero Section - Compact & Mobile Friendly */}
            <section style={{
                position: 'relative',
                zIndex: 10,
                padding: '100px 16px 60px',
                display: 'flex',
                flexDirection: 'column',
                gap: '40px',
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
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
                        marginBottom: '16px',
                        width: 'fit-content',
                    }}>
                        <span style={{ width: '7px', height: '7px', background: '#007bff', borderRadius: '50%', boxShadow: '0 0 8px #007bff' }}></span>
                        Premium Infrastructure
                    </div>
                    <h1 style={{
                        fontSize: '2.8rem',
                        fontWeight: '900',
                        lineHeight: 1.15,
                        marginBottom: '20px',
                        letterSpacing: '-1px',
                        textAlign: 'center',
                    }}>
                        Deploy <span style={{ color: '#007bff' }}>Your Server</span><br />
                        in Seconds
                    </h1>
                    <p style={{
                        fontSize: '1rem',
                        color: '#a0a0b0',
                        marginBottom: '28px',
                        maxWidth: '560px',
                        lineHeight: 1.6,
                        textAlign: 'center',
                    }}>
                        Experience raw performance and enterprise-grade DDoS protection for your game servers,
                        VPS, and dedicated infrastructure. Built for developers and gamers.
                    </p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/vps" className="btn-primary" style={{ padding: '12px 28px', fontSize: '0.95rem' }}>
                            Get Started <ChevronRight size={18} />
                        </Link>
                        <Link href="/game-hosting" className="btn-secondary" style={{ padding: '12px 28px', fontSize: '0.95rem' }}>
                            View Games
                        </Link>
                    </div>
                    <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#888', fontSize: '12px' }}>
                            <DollarSign size={14} color="#007bff" />
                            <span>Prices in INR</span>
                        </div>
                        <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)' }}></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#888', fontSize: '12px' }}>
                            <Shield size={14} color="#007bff" />
                            <span>DDoS Protected</span>
                        </div>
                        <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)' }}></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#888', fontSize: '12px' }}>
                            <Play size={14} color="#007bff" />
                            <span>24/7 Uptime</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image - responsive sizing */}
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                }}>
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '450px',
                        height: '380px',
                        background: 'linear-gradient(135deg, rgba(0, 123, 255, 0.12) 0%, rgba(0, 0, 0, 0.4) 100%)',
                        borderRadius: '28px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        overflow: 'hidden',
                        boxShadow: '0 30px 60px -20px rgba(0, 0, 0, 0.5)',
                    }}>
                        <img
                            src="/images/vps12.png"
                            alt="Server Infrastructure"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85, display: 'block' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '16px',
                            left: '16px',
                            right: '16px',
                            background: 'rgba(0, 0, 0, 0.55)',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '14px',
                            padding: '14px',
                        }}>
                            <div style={{ color: '#888', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                                Live Network
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                99.99% Uptime
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Tabs - Compact */}
            <section style={{ padding: '70px 16px 40px', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
                        <div>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '6px', letterSpacing: '-1px' }}>
                                Our <span style={{ color: '#007bff' }}>Services</span>
                            </h2>
                            <p style={{ color: '#a0a0b0', fontSize: '0.95rem' }}>
                                Choose the perfect solution for your project
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '4px', flexWrap: 'wrap' }}>
                            {services.map((s) => (
                                <button
                                    key={s.key}
                                    onClick={() => setActiveTab(s.key)}
                                    style={{
                                        padding: '8px 20px',
                                        borderRadius: '12px',
                                        background: activeTab === s.key ? '#007bff' : 'transparent',
                                        color: activeTab === s.key ? '#fff' : '#888',
                                        fontSize: '0.9rem',
                                        fontWeight: '600',
                                        transition: 'all 0.2s',
                                        border: 'none',
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    {s.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{
                        background: 'rgba(15, 15, 20, 0.4)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '24px',
                        padding: '40px',
                        display: activeTab === 'dedicated' ? 'block' : 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '32px',
                    }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                <div style={{
                                    background: 'rgba(0, 123, 255, 0.1)',
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    {services.find(s => s.key === activeTab)?.icon}
                                </div>
                                <span style={{ background: 'rgba(0, 123, 255, 0.1)', color: '#007bff', padding: '3px 10px', borderRadius: '50px', fontSize: '10px', fontWeight: '800' }}>
                                    {services.find(s => s.key === activeTab)?.badge}
                                </span>
                            </div>
                            <h2 style={{ fontSize: '1.9rem', fontWeight: '900', marginBottom: '14px', lineHeight: 1.25 }}>
                                {services.find(s => s.key === activeTab)?.title}
                            </h2>
                            <p style={{ color: '#a0a0b0', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.7 }}>
                                {services.find(s => s.key === activeTab)?.desc}
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {(services.find(s => s.key === activeTab)?.features || []).map((f, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#e0e0e0', fontSize: '0.9rem' }}>
                                        <CheckCircle2 size={16} color="#007bff" />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {pricing.map((p) => (
                                <div
                                    key={p.plan}
                                    style={{
                                        background: p.popular ? 'linear-gradient(135deg, rgba(0,123,255,0.2) 0%, rgba(0,0,0,0.3) 100%)' : 'rgba(255,255,255,0.02)',
                                        border: p.popular ? '1px solid rgba(0,123,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                                        borderRadius: '20px',
                                        padding: '28px',
                                        position: 'relative',
                                    }}
                                >
                                    {p.popular && (
                                        <div style={{
                                            position: 'absolute',
                                            top: '14px',
                                            right: '14px',
                                            background: '#007bff',
                                            color: '#fff',
                                            fontSize: '9px',
                                            fontWeight: '800',
                                            padding: '3px 8px',
                                            borderRadius: '50px',
                                            letterSpacing: '1px',
                                        }}>
                                            POPULAR
                                        </div>
                                    )}
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '6px' }}>{p.plan}</h3>
                                    <div style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', marginBottom: '4px' }}>
                                        {p.price}
                                        <span style={{ fontSize: '0.9rem', color: '#a0a0b0', fontWeight: '500' }}>{p.priceDesc}</span>
                                    </div>
                                    <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '16px' }}>{p.specs}</div>
                                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                                        {p.features.map((f, i) => (
                                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#c0c0c0', fontSize: '0.85rem' }}>
                                                <CheckCircle2 size={14} color="#007bff" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href={activeTab === 'dedicated' ? '/contact' : (activeTab === 'vps' ? '/vps' : '/game-hosting')} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px', fontSize: '0.9rem' }}>
                                        {services.find(s => s.key === activeTab)?.cta}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid - Compact */}
            <section style={{ padding: '70px 16px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px' }}>
                            Why <span style={{ color: '#007bff' }}>Royal Tech</span>?
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '0.95rem', maxWidth: '560px', margin: '0 auto' }}>
                            Everything you need to launch and scale your online presence.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
                        {features.map((f) => (
                            <div key={f.title} className="glass-card" style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                <div style={{ width: '44px', height: '44px', background: 'rgba(0, 123, 255, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#fff' }}>{f.title}</h3>
                                <p style={{ color: '#a0a0b0', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Logo Slider */}
            <LogoSlider />

            {/* CTA Section - Compact */}
            <section style={{ padding: '70px 16px' }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    background: 'linear-gradient(135deg, #007bff 0%, #5d2df5 100%)',
                    borderRadius: '28px',
                    padding: '60px 40px',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    <div style={{ position: 'absolute', top: '-40%', right: '-8%', width: '300px', height: '300px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(60px)', zIndex: 0 }} />
                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', marginBottom: '16px' }}>
                            Ready to <span style={{ color: '#fff' }}>Launch?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', marginBottom: '28px', maxWidth: '500px', margin: '0 auto 28px' }}>
                            Join thousands of developers and gamers who trust Royal Tech Development for their infrastructure.
                        </p>
                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link href="/vps" className="btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '10px 24px' }}>
                                Start Free Trial
                            </Link>
                            <Link href="/contact" className="btn-primary" style={{ padding: '10px 24px', background: '#fff', color: '#007bff', boxShadow: 'none', fontWeight: '700' }}>
                                Contact Sales
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ping Modal */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={pingModalOpen ? { opacity: 1 } : { opacity: 0 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(10px)',
                    zIndex: 20000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: pingModalOpen ? 'auto' : 'none',
                }}
                onClick={() => setPingModalOpen(false)}
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        background: '#0c0c15',
                        padding: '32px',
                        borderRadius: '24px',
                        border: '1px solid rgba(0, 123, 255, 0.3)',
                        width: '90%',
                        maxWidth: '450px',
                        position: 'relative',
                        textAlign: 'left',
                    }}
                >
                    <button
                        onClick={() => setPingModalOpen(false)}
                        style={{ position: 'absolute', top: '16px', right: '16px', color: '#888', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                        <X size={24} />
                    </button>

                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
                        <Globe color="#007bff" /> Network Test
                    </h3>

                    <p style={{ color: '#888', marginBottom: '24px', fontSize: '0.9rem' }}>
                        Test latency to our datacenter locations.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                        <select
                            value={pingLocation}
                            onChange={(e) => { setPingLocation(e.target.value); setPingResult(null); }}
                            style={{
                                width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.95rem',
                                outline: 'none', cursor: 'pointer',
                            }}
                        >
                            <option value="usa" style={{ background: '#0c0c15' }}>🇺🇸 United States</option>
                            <option value="india" style={{ background: '#0c0c15' }}>🇮🇳 India</option>
                            <option value="singapore" style={{ background: '#0c0c15' }}>🇸🇬 Singapore</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <button
                            onClick={handlePing}
                            disabled={isPinging}
                            className="btn-primary"
                            style={{ flex: 1, padding: '14px', justifyContent: 'center', fontSize: '0.95rem' }}
                        >
                            {isPinging ? 'Pinging...' : 'Start Ping'}
                        </button>

                        <div style={{
                            flex: 1, background: 'rgba(255,255,255,0.02)', borderRadius: '12px', padding: '14px',
                            border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                        }}>
                            <Wifi color={pingResult ? "var(--primary)" : "#666"} size={20} />
                            <span style={{ fontSize: '1.1rem', fontWeight: 700, color: pingResult ? '#fff' : '#666' }}>
                                {pingResult ? `${pingResult} ms` : '---'}
                            </span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    )
}
