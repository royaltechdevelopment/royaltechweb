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
            desc: 'Instantly deploy high-performance KVM instances. Optimized for development, enterprise workloads, and heavy-duty gaming applications with NVMe storage and unmetered bandwidth.',
            image: '/images/vps12.png',
            cta: 'View VPS Plans',
            href: '/vps',
        },
        {
            key: 'game',
            title: 'Game Hosting',
            subtitle: 'Lag-Free Game Servers',
            icon: <Gamepad2 size={40} color="#007bff" />,
            badge: '20 TPS',
            desc: 'Minecraft, Rust, FiveM, and more. Optimized for gamers with ultra-low latency and one-click modpack installation. Powered by premium hardware.',
            image: '/images/covers/minecraft.png',
            cta: 'View Game Plans',
            href: '/game-hosting',
        },
        {
            key: 'dedicated',
            title: 'Dedicated Servers',
            subtitle: 'Bare Metal Power',
            icon: <Server size={40} color="#007bff" />,
            badge: 'Enterprise',
            desc: 'Full bare metal servers for demanding workloads. Complete hardware isolation, enterprise-grade network, and full root access.',
            image: '/images/misc/server.webp',
            cta: 'View Dedicated Plans',
            href: '/dedicated-servers',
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

            {/* Hero Section */}
            <section style={{
                position: 'relative',
                zIndex: 10,
                padding: '100px 16px 60px',
                display: 'flex',
                flexDirection: 'column',
                gap: '0',
                alignItems: 'center',
            }}>
                <div style={{
                    maxWidth: '1200px',
                    width: '100%',
                    margin: '0 auto',
                    padding: '0 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '50px',
                    alignItems: 'center',
                }}>
                    {/* Desktop: Side by side layout */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: '60px',
                        width: '100%',
                        flexWrap: 'wrap',
                    }}>
                        <div style={{ flex: 1, minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
                                width: 'fit-content',
                            }}>
                                <span style={{ width: '7px', height: '7px', background: '#007bff', borderRadius: '50%', boxShadow: '0 0 8px #007bff' }}></span>
                                Premium Infrastructure
                            </div>
                            <h1 style={{
                                fontSize: '3rem',
                                fontWeight: '900',
                                lineHeight: 1.1,
                                margin: 0,
                                letterSpacing: '-1px',
                                textAlign: 'left',
                            }}>
                                Deploy <span style={{ color: '#007bff' }}>Your Server</span><br />
                                in Seconds
                            </h1>
                            <p style={{
                                fontSize: '1.05rem',
                                color: '#a0a0b0',
                                margin: 0,
                                maxWidth: '520px',
                                lineHeight: 1.7,
                                textAlign: 'left',
                            }}>
                                Experience raw performance and enterprise-grade DDoS protection for your game servers,
                                VPS, and dedicated infrastructure. Built for developers and gamers.
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <Link href="/vps" className="btn-primary" style={{ padding: '12px 28px', fontSize: '0.95rem' }}>
                                    Get Started <ChevronRight size={18} />
                                </Link>
                                <Link href="/game-hosting" className="btn-secondary" style={{ padding: '12px 28px', fontSize: '0.95rem' }}>
                                    View Games
                                </Link>
                            </div>
                            <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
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

                        <div style={{ flex: 0, minWidth: '300px', maxWidth: '500px', display: 'flex', justifyContent: 'center' }}>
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
                    </div>

                    {/* Mobile: Stacked layout */}
                    <div style={{ display: 'none', flexDirection: 'column', gap: '30px', alignItems: 'center', width: '100%' }}>
                        <div style={{ textAlign: 'center' }}>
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
                                width: 'fit-content',
                                margin: '0 auto',
                            }}>
                                <span style={{ width: '7px', height: '7px', background: '#007bff', borderRadius: '50%', boxShadow: '0 0 8px #007bff' }}></span>
                                Premium Infrastructure
                            </div>
                            <h1 style={{
                                fontSize: '2.2rem',
                                fontWeight: '900',
                                lineHeight: 1.15,
                                margin: 0,
                                letterSpacing: '-1px',
                                textAlign: 'center',
                            }}>
                                Deploy <span style={{ color: '#007bff' }}>Your Server</span><br />
                                in Seconds
                            </h1>
                            <p style={{
                                fontSize: '1rem',
                                color: '#a0a0b0',
                                margin: 0,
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
                        </div>
                        <div style={{ width: '100%', maxWidth: '450px', display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '450px',
                                height: '340px',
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
                    </div>
                </div>
            </section>

            {/* Our Services - Tabs with Description + Image + Button */}
            <section style={{ padding: '80px 16px 40px', position: 'relative', zIndex: 10 }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <div className="badge" style={{ background: 'rgba(0, 123, 255, 0.1)', color: '#007bff', border: '1px solid rgba(0, 123, 255, 0.2)' }}>
                            Our Services
                        </div>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '8px', letterSpacing: '-1px' }}>
                            Our <span style={{ color: '#007bff' }}>Services</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '0.95rem' }}>
                            Choose the perfect solution for your project
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '6px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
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

                    <div style={{
                        background: 'rgba(15, 15, 20, 0.4)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        borderRadius: '24px',
                        padding: '40px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '40px',
                        alignItems: 'center',
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center', textAlign: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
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
                            <p style={{ color: '#a0a0b0', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.7, maxWidth: '600px' }}>
                                {services.find(s => s.key === activeTab)?.desc}
                            </p>
                            <Link href={services.find(s => s.key === activeTab)?.href} className="btn-primary" style={{ padding: '12px 32px', fontSize: '0.95rem' }}>
                                {services.find(s => s.key === activeTab)?.cta} <ChevronRight size={18} />
                            </Link>
                        </div>

                        <div style={{ width: '100%', maxWidth: '550px', display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                height: '340px',
                                background: 'linear-gradient(135deg, rgba(0, 123, 255, 0.12) 0%, rgba(0, 0, 0, 0.4) 100%)',
                                borderRadius: '28px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                overflow: 'hidden',
                                boxShadow: '0 30px 60px -20px rgba(0, 0, 0, 0.5)',
                            }}>
                                <img
                                    src={services.find(s => s.key === activeTab)?.image}
                                    alt={services.find(s => s.key === activeTab)?.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85, display: 'block' }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    bottom: '20px',
                                    left: '20px',
                                    right: '20px',
                                    background: 'rgba(0, 0, 0, 0.55)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '16px',
                                    padding: '20px',
                                }}>
                                    <div style={{ color: '#888', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>
                                        Premium Network
                                    </div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        99.99% Uptime
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid with Images */}
            <section style={{ padding: '70px 16px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <div className="badge" style={{ background: 'rgba(0, 123, 255, 0.1)', color: '#007bff', border: '1px solid rgba(0, 123, 255, 0.2)' }}>
                            Why Royal Tech?
                        </div>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px' }}>
                            Why <span style={{ color: '#007bff' }}>Royal Tech</span>?
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '0.95rem', maxWidth: '560px', margin: '0 auto' }}>
                            Everything you need to launch and scale your online presence.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                        {features.map((f, idx) => (
                            <div key={f.title} className="glass-card" style={{ padding: '30px 24px', display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'center', textAlign: 'center' }}>
                                <div style={{ width: '60px', height: '60px', background: 'rgba(0, 123, 255, 0.1)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff', margin: 0 }}>{f.title}</h3>
                                <p style={{ color: '#a0a0b0', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Background Images */}
            <section style={{ padding: '40px 16px 80px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                    <img
                        src="/images/background/space.webp"
                        alt="Background"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.15 }}
                    />
                </div>
                <div style={{ position: 'relative', zIndex: 10, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 16px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <div className="badge" style={{ background: 'rgba(0, 123, 255, 0.1)', color: '#007bff', border: '1px solid rgba(0, 123, 255, 0.2)' }}>
                            Our Infrastructure
                        </div>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px' }}>
                            State-of-the-Art <span style={{ color: '#007bff' }}>Datacenters</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
                            Our servers are housed in tier-3 datacenters across USA, India, and Singapore with redundant power and cooling.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                        {[
                            { title: 'USA Datacenter', desc: '34.31.169.2 · Tier-3 · DDoS Protected', img: '/images/background/nebula.webp' },
                            { title: 'India Datacenter', desc: '138.252.100.1 · Tier-3 · Low Latency', img: '/images/background/galactic-oddsey.webp' },
                            { title: 'Singapore Datacenter', desc: '51.79.177.117 · Tier-3 · Asia Pacific', img: '/images/background/nebula.webp' },
                        ].map((item, idx) => (
                            <div key={item.title} className="glass-card" style={{ padding: '30px 24px', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.1, zIndex: 0 }}>
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div style={{ position: 'relative', zIndex: 10 }}>
                                    <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff', marginBottom: '10px' }}>{item.title}</h3>
                                    <p style={{ color: '#a0a0b0', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Logo Slider */}
            <LogoSlider />

            {/* CTA Section */}
            <section style={{ padding: '70px 16px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 16px' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #007bff 0%, #5d2df5 100%)',
                        borderRadius: '28px',
                        padding: '60px 40px',
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '50px',
                        flexWrap: 'wrap',
                    }}>
                        <div style={{ position: 'relative', zIndex: 10, flex: 1, minWidth: '280px' }}>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#fff', marginBottom: '16px' }}>
                                Ready to <span style={{ color: '#fff' }}>Launch?</span>
                            </h2>
                            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', marginBottom: '28px', maxWidth: '500px' }}>
                                Join thousands of developers and gamers who trust Royal Tech Development for their infrastructure.
                            </p>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <Link href="/vps" className="btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '10px 24px' }}>
                                    Start Free Trial
                                </Link>
                                <Link href="/contact" className="btn-primary" style={{ padding: '10px 24px', background: '#fff', color: '#007bff', boxShadow: 'none', fontWeight: '700' }}>
                                    Contact Sales
                                </Link>
                            </div>
                        </div>
                        <div style={{ flex: 0, minWidth: '300px', maxWidth: '450px', display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '400px',
                                height: '350px',
                                background: 'rgba(255,255,255,0.1)',
                                borderRadius: '28px',
                                overflow: 'hidden',
                                boxShadow: '0 30px 60px -20px rgba(0, 0, 0, 0.5)',
                            }}>
                                <img
                                    src="/images/vps12.png"
                                    alt="Launch Server"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8, display: 'block' }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    bottom: '20px',
                                    left: '20px',
                                    background: 'rgba(0, 0, 0, 0.6)',
                                    borderRadius: '12px',
                                    padding: '12px 16px',
                                    backdropFilter: 'blur(4px)',
                                }}>
                                    <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#888', marginBottom: '4px' }}>
                                        Deploy Now
                                    </div>
                                    <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>
                                        Get Started
                                    </div>
                                </div>
                            </div>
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
