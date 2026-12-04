'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
    Menu, X, Server, Cpu, Globe, Gamepad2, Shield, Cubes, Bot,
    Activity, Gamepad, Info, Phone, FileText, Lock, RotateCcw, AlertTriangle,
    ChevronDown
} from 'lucide-react'

const MEGA_ITEMS = {
    compute: [
        { href: '/vps', icon: <Cpu size={20} />, title: 'VPS Hosting', desc: 'High-performance KVM nodes' },
        { href: '/dedicated-servers', icon: <Server size={20} />, title: 'Dedicated Servers', desc: 'Bare metal power' },
        { href: '/web-hosting', icon: <Globe size={20} />, title: 'Web Hosting', desc: 'cPanel optimizations' },
        { href: '/bot-hosting', icon: <Bot size={20} />, title: 'Bot Hosting', desc: 'Reliable 24/7 nodes' },
    ],
    gaming: [
        { href: '/game-hosting', icon: <Gamepad size={20} />, title: 'All Game Servers', desc: 'View all supported games' },
        { href: '/minecraft', icon: <Gamepad2 size={20} />, title: 'Minecraft Hosting', desc: 'Perfect 20 TPS performance' },
        { href: '/game-proxy', icon: <Activity size={20} />, title: 'Game Proxy', desc: 'DDoS protected routing' },
        { href: '/ddos-protection', icon: <Shield size={20} />, title: 'DDoS Protection', desc: 'Advanced network security' },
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
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '94%',
                maxWidth: '1280px',
                background: 'rgba(10, 10, 12, 0.9)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '30px',
                zIndex: 1000,
                padding: '0 32px',
                transition: 'all 0.4s ease',
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    height: '72px',
                }}>
                    {/* Logo */}
                    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src="/images/smarty.png" alt="Royal Tech Development" style={{ height: '26px', width: 'auto' }} />
                        <span style={{
                            color: '#fff',
                            fontSize: '20px',
                            fontWeight: '800',
                            letterSpacing: '-0.5px',
                            background: 'linear-gradient(90deg, #fff, #007bff)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}>
                            Royal Tech Development
                        </span>
                    </Link>

                    {/* Desktop Menu Links */}
                    <div style={{ display: 'flex', gap: '34px' }}>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <a
                            href="https://store.royalweb.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                fontSize: '13px',
                                fontWeight: '600',
                                padding: '8px 18px',
                                background: '#000',
                                borderRadius: '50px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: '#fff',
                            }}
                        >
                            Log In
                        </a>
                        <a
                            href="https://store.royalweb.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                fontSize: '13px',
                                fontWeight: '600',
                                padding: '8px 22px',
                                background: 'var(--primary)',
                                borderRadius: '50px',
                                color: '#fff',
                            }}
                        >
                            Sign Up
                        </a>
                    </div>
                </div>
            </nav>

            {/* Mobile Hamburger */}
            <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div className="mobile-nav-overlay" onClick={() => setMobileOpen(false)}>
                    <div className="mobile-nav-header" onClick={(e) => e.stopPropagation()}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img src="/images/smarty.png" alt="Royal Tech Development" style={{ height: '26px' }} />
                            <span style={{
                                fontSize: '18px',
                                fontWeight: '800',
                                color: '#fff',
                                background: 'linear-gradient(90deg, #fff, #007bff)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}>
                                Royal Tech Development
                            </span>
                        </div>
                        <button onClick={() => setMobileOpen(false)} className="mobile-close">
                            <X size={26} />
                        </button>
                    </div>

                    <div className="mobile-nav-list" onClick={(e) => e.stopPropagation()}>
                        <MobileMenuSection
                            title="Products"
                            groups={[
                                { group: 'COMPUTE HOSTING', items: MEGA_ITEMS.compute },
                                { group: 'GAME HOSTING', items: MEGA_ITEMS.gaming },
                            ]}
                        />
                        <MobileMenuSection
                            title="Company"
                            groups={[{ group: '', items: MEGA_ITEMS.company }]}
                        />
                        <MobileMenuSection
                            title="Legal"
                            groups={[{ group: '', items: MEGA_ITEMS.legal }]}
                        />
                    </div>

                    <div className="mobile-nav-actions" onClick={(e) => e.stopPropagation()}>
                        <a
                            href="https://store.royalweb.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            style={{ width: '100%', justifyContent: 'center' }}
                        >
                            Log In / Sign Up
                        </a>
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
                            <a href="https://discord.gg/j6CZhqgHRy" target="_blank" rel="noopener noreferrer" style={{ color: '#5865F2' }}>Discord</a>
                            <span style={{ color: '#666', fontSize: '12px' }}>/</span>
                            <a href="/contact" style={{ color: '#888' }}>Contact</a>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

function DesktopNavItem({ title, items, key, isOpen, onToggle }) {
    return (
        <div
            className="desktop-nav-item"
            style={{ position: 'relative', display: 'flex', flexDirection: 'column', height: '72px' }}
            onMouseEnter={() => onToggle()}
            onMouseLeave={() => onToggle()}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '26px 0',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: isOpen ? 'var(--primary)' : '#fff',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                }}
            >
                {title} <ChevronDown size={12} style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </div>

            {isOpen && (
                <div className="desktop-mega" style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%) translateY(10px)',
                    background: '#060608',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '20px',
                    padding: '30px',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.7)',
                    minWidth: '560px',
                    opacity: '1',
                    visibility: 'visible',
                    transition: 'all 0.3s',
                    zIndex: 999,
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
                        {items.map((group, gi) => (
                            <div key={gi}>
                                {group.group && (
                                    <h4 style={{
                                        fontSize: '10px',
                                        color: '#888',
                                        letterSpacing: '1.5px',
                                        marginBottom: '16px',
                                        textTransform: 'uppercase',
                                    }}>{group.group}</h4>
                                )}
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {group.items.map((item, ii) => (
                                        <Link
                                            key={ii}
                                            href={item.href}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                padding: '10px 14px',
                                                borderRadius: '12px',
                                                color: '#fff',
                                                textDecoration: 'none',
                                                fontSize: '14px',
                                                transition: 'background 0.2s',
                                            }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                                        >
                                            {item.icon}
                                            <div>
                                                <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '2px' }}>{item.title}</div>
                                                {item.desc && <div style={{ fontSize: '12px', color: '#888' }}>{item.desc}</div>}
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
        <div style={{ marginBottom: '24px' }}>
            <button
                onClick={() => setOpen(!open)}
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    padding: '16px 0',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    color: '#fff',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                }}
            >
                {title}
                <ChevronDown size={16} style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }} />
            </button>

            {open && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {groups.map((group, gi) => (
                        <div key={gi}>
                            {group.group && (
                                <div style={{
                                    fontSize: '10px',
                                    color: '#888',
                                    letterSpacing: '1.5px',
                                    marginBottom: '10px',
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
                                        fontSize: '0.95rem',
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
                                    <span>{item.title}</span>
                                    {item.desc && <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#666' }}>{item.desc}</span>}
                                </Link>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
