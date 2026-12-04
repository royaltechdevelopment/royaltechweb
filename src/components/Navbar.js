'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
    Menu, X, Server, Cpu, Globe, Gamepad2, Shield, Cubes, Bot,
    Activity, Gamepad, Info, Phone, FileText, Lock, RotateCcw, AlertTriangle,
    ChevronDown, MessagesSquare, Mail
} from 'lucide-react'
import { useCurrency, currencyRates } from '@/context/CurrencyContext'

const MEGA_ITEMS = {
    compute: [
        { href: '/vps', icon: <Cpu size={18} />, title: 'VPS Hosting', desc: 'High-performance KVM nodes' },
        { href: '/dedicated-servers', icon: <Server size={18} />, title: 'Dedicated Servers', desc: 'Bare metal power' },
        { href: '/web-hosting', icon: <Globe size={18} />, title: 'Web Hosting', desc: 'cPanel optimizations' },
        { href: '/bot-hosting', icon: <Bot size={18} />, title: 'Bot Hosting', desc: 'Reliable 24/7 nodes' },
    ],
    gaming: [
        { href: '/game-hosting', icon: <Gamepad size={18} />, title: 'All Game Servers', desc: 'View all supported games' },
        { href: '/minecraft', icon: <Gamepad2 size={18} />, title: 'Minecraft Hosting', desc: 'Perfect 20 TPS performance' },
        { href: '/game-proxy', icon: <Activity size={18} />, title: 'Game Proxy', desc: 'DDoS protected routing' },
        { href: '/ddos-protection', icon: <Shield size={18} />, title: 'DDoS Protection', desc: 'Advanced network security' },
    ],
    company: [
        { href: '/about', icon: <Info size={16} />, title: 'About Us' },
        { href: '/contact', icon: <Phone size={16} />, title: 'Contact Us' },
        { href: '/status', icon: <Activity size={16} />, title: 'Status' },
    ],
    legal: [
        { href: '/legal/terms-of-service', icon: <FileText size={16} />, title: 'Terms of Service' },
        { href: '/legal/privacy-policy', icon: <Lock size={16} />, title: 'Privacy Policy' },
        { href: '/legal/refund-policy', icon: <RotateCcw size={16} />, title: 'Refund Policy' },
        { href: '/legal/dmca', icon: <AlertTriangle size={16} />, title: 'DMCA Policy' },
        { href: '/legal/branding', icon: <Shield size={16} />, title: 'Branding Guidelines' },
    ],
}

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [desktopOpen, setDesktopOpen] = useState({})

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 900) {
                setMobileOpen(false)
            }
        }
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const toggleDesktop = (key) => {
        setDesktopOpen(prev => {
            const next = { ...prev }
            next[key] = !next[key]
            return next
        })
    }

    return (
        <>
            {/* Desktop Navbar */}
            <nav className="desktop-nav" style={{
                position: 'fixed',
                top: '15px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '94%',
                maxWidth: '1200px',
                background: 'rgba(10, 10, 12, 0.85)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px',
                zIndex: 1000,
                padding: '0 24px',
                transition: 'all 0.3s ease',
                height: '64px',
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    height: '64px',
                    width: '100%',
                }}>
                    {/* Logo */}
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img src="/images/smarty.png" alt="Royal Tech Development" style={{ height: '24px', width: 'auto' }} />
                        <span style={{
                            color: '#fff',
                            fontSize: '17px',
                            fontWeight: '800',
                            letterSpacing: '-0.5px',
                            background: 'linear-gradient(90deg, #fff, #007bff)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Royal Tech Development
                        </span>
                    </Link>

                    {/* Desktop Menu Links (hidden on mobile) */}
                    <div className="nav-menu-links" style={{ display: 'flex', gap: '28px', flex: 1, justifyContent: 'center' }}>
                        <DesktopNavItem
                            title="Products"
                            items={[
                                { group: 'COMPUTE HOSTING', items: MEGA_ITEMS.compute },
                                { group: 'GAME HOSTING', items: MEGA_ITEMS.gaming },
                            ]}
                            key="products"
                            isOpen={desktopOpen.products}
                            onToggle={() => toggleDesktop('products')}
                        />
                        <DesktopNavItem
                            title="Company"
                            items={[{ group: '', items: MEGA_ITEMS.company }]}
                            key="company"
                            isOpen={desktopOpen.company}
                            onToggle={() => toggleDesktop('company')}
                        />
                        <DesktopNavItem
                            title="Legal"
                            items={[{ group: '', items: MEGA_ITEMS.legal }]}
                            key="legal"
                            isOpen={desktopOpen.legal}
                            onToggle={() => toggleDesktop('legal')}
                        />
                    </div>

                    {/* Actions */}
                    <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <CurrencySelector />
                        <a
                            href="https://store.royalweb.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                padding: '7px 16px',
                                background: '#000',
                                borderRadius: '50px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: '#fff',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            Log In
                        </a>
                        <a
                            href="https://store.royalweb.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                fontSize: '12px',
                                fontWeight: '600',
                                padding: '7px 18px',
                                background: 'var(--primary)',
                                borderRadius: '50px',
                                color: '#fff',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            Sign Up
                        </a>
                    </div>
                </div>
            </nav>

            {/* Mobile Hamburger - Right side (top-right corner of header) */}
            <button
                className="hamburger"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                style={{
                    position: 'fixed',
                    top: '35px',
                    right: '20px',
                    zIndex: 10010,
                    display: 'none',
                    background: 'none',
                    border: 'none',
                    padding: '6px',
                    '@media (max-width: 900px)': { display: 'flex' },
                }}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div className="mobile-nav-overlay" onClick={() => setMobileOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(2, 2, 2, 0.98)', backdropFilter: 'blur(24px)', display: 'flex', flexDirection: 'column' }}>
                    <div className="mobile-nav-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }} onClick={(e) => e.stopPropagation()}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img src="/images/smarty.png" alt="Royal Tech Development" style={{ height: '24px' }} />
                            <span style={{
                                fontSize: '17px',
                                fontWeight: '800',
                                color: '#fff',
                                background: 'linear-gradient(90deg, #fff, #007bff)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}>
                                Royal Tech Development
                            </span>
                        </div>
                        <button onClick={() => setMobileOpen(false)} style={{ background: 'none', border: 'none', padding: '4px' }}>
                            <X size={24} />
                        </button>
                    </div>

                    <div className="mobile-nav-list" style={{ flex: 1, padding: '24px', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
                        <MobileMenuSection title="Products" groups={[
                            { group: 'COMPUTE HOSTING', items: MEGA_ITEMS.compute },
                            { group: 'GAME HOSTING', items: MEGA_ITEMS.gaming },
                        ]} />
                        <MobileMenuSection title="Company" groups={[{ group: '', items: MEGA_ITEMS.company }]} />
                        <MobileMenuSection title="Legal" groups={[{ group: '', items: MEGA_ITEMS.legal }]} />
                    </div>

                    <div className="mobile-nav-actions" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.08)' }} onClick={(e) => e.stopPropagation()}>
                        <CurrencySelector />
                        <a href="https://store.royalweb.in/" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '0.95rem' }}>
                            Log In / Sign Up
                        </a>
                        <a href="https://discord.gg/j6CZhqgHRy" target="_blank" rel="noopener noreferrer" style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                            width: '100%', padding: '12px 20px',
                            background: 'rgba(88, 101, 242, 0.1)',
                            border: '1px solid rgba(88, 101, 242, 0.2)',
                            borderRadius: '12px',
                            color: '#5865F2',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            textDecoration: 'none',
                            transition: 'all 0.2s',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(88, 101, 242, 0.2)'
                                e.currentTarget.style.borderColor = 'rgba(88, 101, 242, 0.4)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(88, 101, 242, 0.1)'
                                e.currentTarget.style.borderColor = 'rgba(88, 101, 242, 0.2)'
                            }}
                        >
                            <MessagesSquare size={18} fill="currentColor" />
                            Discord Community
                        </a>
                        <a href="/contact" style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                            width: '100%', padding: '12px 20px',
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '12px',
                            color: '#fff',
                            fontSize: '0.95rem',
                            fontWeight: '600',
                            textDecoration: 'none',
                            transition: 'all 0.2s',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                            }}
                        >
                            <Mail size={18} />
                            Contact Support
                        </a>
                    </div>
                </div>
            )}
        </>
    )
}

function DesktopNavItem({ title, items, key, isOpen, onToggle }) {
    return (
        <div
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '64px' }}
            onMouseEnter={() => onToggle()}
            onMouseLeave={() => onToggle()}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '22px 0',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: isOpen ? 'var(--primary)' : '#fff',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                }}
            >
                {title} <ChevronDown size={10} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </div>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%) translateY(8px)',
                    background: '#060608',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '24px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.7)',
                    minWidth: '520px',
                    opacity: '1',
                    visibility: 'visible',
                    transition: 'all 0.2s',
                    zIndex: 999,
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
                        {items.map((group, gi) => (
                            <div key={gi}>
                                {group.group && (
                                    <h4 style={{
                                        fontSize: '10px',
                                        color: '#888',
                                        letterSpacing: '1.5px',
                                        marginBottom: '14px',
                                        textTransform: 'uppercase',
                                    }}>{group.group}</h4>
                                )}
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    {group.items.map((item, ii) => (
                                        <Link
                                            key={ii}
                                            href={item.href}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                                padding: '8px 12px',
                                                borderRadius: '10px',
                                                color: '#fff',
                                                textDecoration: 'none',
                                                fontSize: '13px',
                                                transition: 'background 0.2s',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                                        >
                                            {item.icon}
                                            <div>
                                                <div style={{ fontWeight: '700', fontSize: '13px', marginBottom: '2px' }}>{item.title}</div>
                                                {item.desc && <div style={{ fontSize: '11px', color: '#888' }}>{item.desc}</div>}
                                            </div>
                                        </Link>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

function MobileMenuSection({ title, groups }) {
    const [open, setOpen] = useState(false)

    return (
        <div style={{ marginBottom: '20px' }}>
            <button
                onClick={() => setOpen(!open)}
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    padding: '14px 0',
                    fontSize: '1rem',
                    fontWeight: '700',
                    color: '#fff',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                }}
            >
                {title}
                <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>

            {open && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {groups.map((group, gi) => (
                        <div key={gi}>
                            {group.group && (
                                <div style={{
                                    fontSize: '10px',
                                    color: '#888',
                                    letterSpacing: '1.5px',
                                    marginBottom: '8px',
                                    textTransform: 'uppercase',
                                    paddingLeft: '4px',
                                }}>{group.group}</div>
                            )}
                            {group.items.map((item, ii) => (
                                <Link
                                    key={ii}
                                    href={item.href}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        padding: '12px 16px',
                                        borderRadius: '12px',
                                        color: '#ccc',
                                        textDecoration: 'none',
                                        fontSize: '0.9rem',
                                        transition: 'all 0.2s',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(0,123,255,0.1)'
                                        e.currentTarget.style.color = '#fff'
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent'
                                        e.currentTarget.style.color = '#ccc'
                                    }}
                                >
                                    {item.icon}
                                    <span style={{ flex: 1 }}>{item.title}</span>
                                    {item.desc && <span style={{ fontSize: '11px', color: '#666' }}>{item.desc}</span>}
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

function CurrencySelector() {
    const { currency, setCurrency } = useCurrency()
    const [open, setOpen] = useState(false)

    return (
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <button
                onClick={() => setOpen(!open)}
                style={{
                    background: open ? 'rgba(255,255,255,0.05)' : 'transparent',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '50px',
                    padding: '7px 14px',
                    color: '#fff',
                    fontSize: '12px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer',
                    transition: 'background 0.3s',
                }}
            >
                <Globe size={14} color="#888" />
                <span>{currency}</span>
                <ChevronDown size={12} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>

            {open && (
                <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    background: '#111',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    padding: '8px',
                    minWidth: '120px',
                    zIndex: 1000,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                }}>
                    {Object.keys(currencyRates).map((curr) => (
                        <button
                            key={curr}
                            onClick={() => { setCurrency(curr); setOpen(false) }}
                            style={{
                                background: currency === curr ? 'rgba(255,255,255,0.1)' : 'transparent',
                                border: 'none',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                color: currency === curr ? '#fff' : '#888',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                textAlign: 'left',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                transition: 'all 0.2s',
                            }}
                        >
                            <span style={{ fontWeight: 'bold' }}>{currencyRates[curr].symbol}</span>
                            {curr}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
