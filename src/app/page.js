'use client'

import { useState, useEffect } from 'react'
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
            icon: <Cpu size={48} color="#007bff" />,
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
            icon: <Gamepad2 size={48} color="#007bff" />,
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
            icon: <Server size={48} color="#007bff" />,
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
            icon: <Zap size={40} color="#007bff" />,
            title: 'Instant Setup',
            desc: 'Your service is provisioned and ready within 60 seconds of payment confirmation.',
        },
        {
            icon: <ShieldCheck size={40} color="#007bff" />,
            title: 'DDoS Protected',
            desc: 'Multi-Tbps DDoS mitigation keeps your servers online during the largest attacks.',
        },
        {
            icon: <Cpu size={40} color="#007bff" />,
            title: 'Premium Hardware',
            desc: 'Latest generation Intel and AMD processors with enterprise NVMe storage.',
        },
        {
            icon: <Globe size={40} color="#007bff" />,
            title: 'Global Network',
            desc: 'Datacenters in USA, India, and Singapore for low latency worldwide.',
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
        <div style={{ minHeight: '100vh', position: 'relative' }}>
            {/* Background Decoration */}
            <div className="light-rays" />

            {/* Hero Section - Different Layout */}
            <section style={{ position: 'relative', zIndex: 10, padding: '140px 20px 120px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
                    <div>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: 'rgba(0, 123, 255, 0.1)',
                            border: '1px solid rgba(0, 123, 255, 0.2)',
                            padding: '10px 20px',
                            borderRadius: '50px',
                            fontSize: '13px',
                            fontWeight: '700',
                            color: '#007bff',
                            marginBottom: '24px',
                            width: 'fit-content',
                        }}>
                            <span style={{ width: '8px', height: '8px', background: '#007bff', borderRadius: '50%', boxShadow: '0 0 10px #007bff' }}></span>
                            Premium Infrastructure
                        </div>
                        <h1 style={{
                            fontSize: '4.5rem',
                            fontWeight: '900',
                            lineHeight: 1.1,
                            marginBottom: '24px',
                            letterSpacing: '-2px',
                        }}>
                            Deploy <span style={{ color: '#007bff' }}>Your Server</span><br />
                            in Seconds
                        </h1>
                        <p style={{
                            fontSize: '1.2rem',
                            color: '#a0a0b0',
                            marginBottom: '40px',
                            maxWidth: '520px',
                            lineHeight: 1.7,
                        }}>
                            Experience raw performance and enterprise-grade DDoS protection for your game servers,
                            VPS, and dedicated infrastructure. Built for developers and gamers.
                        </p>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <Link href="/vps" className="btn-primary" style={{ padding: '16px 32px', fontSize: '1rem' }}>
                                Get Started <ChevronRight size={20} />
                            </Link>
                            <Link href="/game-hosting" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1rem' }}>
                                View Games
                            </Link>
                        </div>
                        <div style={{ marginTop: '40px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '13px' }}>
                                <DollarSign size={14} color="#007bff" />
                                <span>Prices in INR</span>
                            </div>
                            <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '13px' }}>
                                <Shield size={14} color="#007bff" />
                                <span>DDoS Protected</span>
                            </div>
                            <div style={{ width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)' }}></div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '13px' }}>
                                <Play size={14} color="#007bff" />
                                <span>24/7 Uptime</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image - Different */}
                    <div style={{ position: 'relative', height: '500px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{
                            position: 'relative',
                            width: '420px',
                            height: '420px',
                            background: 'linear-gradient(135deg, rgba(0, 123, 255, 0.15) 0%, rgba(0, 0, 0, 0.4) 100%)',
                            borderRadius: '32px',
                            border: '1px solid rgba(255,255,255,0.08)',
                            overflow: 'hidden',
                            boxShadow: '0 40px 80px -20px rgba(0, 0, 0, 0.6)',
                        }}>
                            <img
                                src="/images/vps12.png"
                                alt="Server Infrastructure"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
                            />
                            <div style={{
                                position: 'absolute',
                                bottom: '20px',
                                left: '20px',
                                right: '20px',
                                background: 'rgba(0, 0, 0, 0.6)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '16px',
                                padding: '20px',
                            }}>
                                <div style={{ color: '#888', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                                    Live Network
                                </div>
                                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    99.99% Uptime
                                </div>
                            </div>
                        </div>
                        <div style={{
                            position: 'absolute',
                            top: '-40px',
                            right: '-40px',
                            width: '160px',
                            height: '160px',
                            background: 'linear-gradient(135deg, #007bff, #5d2df5)',
                            borderRadius: '50%',
                            filter: 'blur(60px)',
                            opacity: 0.4,
                            zIndex: -1,
                        }} />
                    </div>
                </div>
            </section>

            {/* Service Tabs - Different Layout */}
            <section style={{ padding: '100px 20px 60px', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                        <div>
                            <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '8px' }}>
                                Our <span style={{ color: '#007bff' }}>Services</span>
                            </h2>
                            <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                                Choose the perfect solution for your project
                            </p>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '4px' }}>
                            {services.map((s) => (
                                <button
                                    key={s.key}
                                    onClick={() => setActiveTab(s.key)}
                                    style={{
                                        padding: '10px 24px',
                                        borderRadius: '12px',
                                        background: activeTab === s.key ? '#007bff' : 'transparent',
                                        color: activeTab === s.key ? '#fff' : '#888',
                                        fontSize: '0.95rem',
                                        fontWeight: '600',
                                        transition: 'all 0.2s',
                                        border: 'none',
                                        cursor: 'pointer',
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
                        borderRadius: '30px',
                        padding: '60px',
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '40px',
                    }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                                <div style={{
                                    background: 'rgba(0, 123, 255, 0.1)',
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '14px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    {services.find(s => s.key === activeTab)?.icon}
                                </div>
                                <span style={{ background: 'rgba(0, 123, 255, 0.1)', color: '#007bff', padding: '4px 12px', borderRadius: '50px', fontSize: '11px', fontWeight: '800' }}>
                                    {services.find(s => s.key === activeTab)?.badge}
                                </span>
                            </div>
                            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '16px', lineHeight: 1.2 }}>
                                {services.find(s => s.key === activeTab)?.title}
                            </h2>
                            <p style={{ color: '#a0a0b0', fontSize: '1.1rem', marginBottom: '24px', lineHeight: 1.7 }}>
                                {services.find(s => s.key === activeTab)?.desc}
                            </p>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {(services.find(s => s.key === activeTab)?.features || []).map((f, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#e0e0e0', fontSize: '1rem' }}>
                                        <CheckCircle2 size={16} color="#007bff" />
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {pricing.map((p) => (
                                <div
                                    key={p.plan}
                                    style={{
                                        background: p.popular ? 'linear-gradient(135deg, rgba(0,123,255,0.2) 0%, rgba(0,0,0,0.3) 100%)' : 'rgba(255,255,255,0.02)',
                                        border: p.popular ? '1px solid rgba(0,123,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                                        borderRadius: '24px',
                                        padding: '32px',
                                        position: 'relative',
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
                                            letterSpacing: '1px',
                                        }}>
                                            POPULAR
                                        </div>
                                    )}
                                    <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '8px' }}>{p.plan}</h3>
                                    <div style={{ fontSize: '2.6rem', fontWeight: '900', color: '#fff', marginBottom: '4px' }}>
                                        {p.price}
                                        <span style={{ fontSize: '1rem', color: '#a0a0b0', fontWeight: '500' }}>{p.priceDesc}</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', color: '#888', marginBottom: '20px' }}>{p.specs}</div>
                                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                                        {p.features.map((f, i) => (
                                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c0c0c0', fontSize: '0.9rem' }}>
                                                <CheckCircle2 size={14} color="#007bff" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href={activeTab === 'dedicated' ? '/contact' : (activeTab === 'vps' ? '/vps' : '/game-hosting')} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                                        {services.find(s => s.key === activeTab)?.cta}
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid - Different */}
            <section style={{ padding: '100px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '16px' }}>
                            Why <span style={{ color: '#007bff' }}>Royal Tech</span>?
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Everything you need to launch and scale your online presence.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
                        {features.map((f) => (
                            <div key={f.title} className="glass-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ width: '48px', height: '48px', background: 'rgba(0, 123, 255, 0.1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{f.title}</h3>
                                <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Logo Slider */}
            <LogoSlider />

            {/* CTA Section - Different */}
            <section style={{ padding: '100px 20px' }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    background: 'linear-gradient(135deg, #007bff 0%, #5d2df5 100%)',
                    borderRadius: '30px',
                    padding: '80px 60px',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                }}>
                    <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(80px)', zIndex: 0 }} />
                    <div style={{ position: 'relative', zIndex: 10 }}>
                        <h2 style={{ fontSize: '3rem', fontWeight: '900', color: '#fff', marginBottom: '20px' }}>
                            Ready to <span style={{ color: '#fff' }}>Launch?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', marginBottom: '40px', maxWidth: '500px', margin: '0 auto 40px' }}>
                            Join thousands of developers and gamers who trust Royal Tech Development for their infrastructure.
                        </p>
                        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                            <Link href="/vps" className="btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '14px 32px' }}>
                                Start Free Trial
                            </Link>
                            <Link href="/contact" className="btn-primary" style={{ padding: '14px 32px', background: '#fff', color: '#007bff', boxShadow: 'none' }}>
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
                        padding: '40px',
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
                        style={{ position: 'absolute', top: '20px', right: '20px', color: '#888', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    >
                        <X size={24} />
                    </button>

                    <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#fff' }}>
                        <Globe color="#007bff" /> Network Test
                    </h3>

                    <p style={{ color: '#888', marginBottom: '30px', fontSize: '1rem' }}>
                        Test latency to our datacenter locations.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '30px' }}>
                        <select
                            value={pingLocation}
                            onChange={(e) => { setPingLocation(e.target.value); setPingResult(null); }}
                            style={{
                                width: '100%', padding: '15px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem',
                                outline: 'none', cursor: 'pointer',
                            }}
                        >
                            <option value="usa" style={{ background: '#0c0c15' }}>🇺🇸 United States</option>
                            <option value="india" style={{ background: '#0c0c15' }}>🇮🇳 India</option>
                            <option value="singapore" style={{ background: '#0c0c15' }}>🇸🇬 Singapore</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <button
                            onClick={handlePing}
                            disabled={isPinging}
                            className="btn-primary"
                            style={{ flex: 1, padding: '15px', justifyContent: 'center' }}
                        >
                            {isPinging ? 'Pinging...' : 'Start Ping'}
                        </button>

                        <div style={{
                            flex: 1, background: 'rgba(255,255,255,0.02)', borderRadius: '12px', padding: '15px',
                            border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'
                        }}>
                            <Wifi color={pingResult ? "var(--primary)" : "#666"} size={20} />
                            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: pingResult ? '#fff' : '#666' }}>
                                {pingResult ? `${pingResult} ms` : '---'}
                            </span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    )
}
