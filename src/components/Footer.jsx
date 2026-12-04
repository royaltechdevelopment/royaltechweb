'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useCurrency, currencyRates } from '@/context/CurrencyContext'
import {
    Server, HardDrive, Globe, Bot, LayoutGrid, Mail, Star, Info, FileText,
    Terminal, Instagram, Youtube, MessagesSquare, ChevronDown, Shield, CreditCard,
    Activity, Wifi, Clock, RotateCcw, AlertTriangle,
} from 'lucide-react'

const DiscordIcon = ({ size = 20, color = 'currentColor' }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12h.01M15 12h.01M7.5 7.5c3.5-1 5.5-1 9 0a10 10 0 0 1 5 13 11 11 0 0 1-9.5 2 11 11 0 0 1-9.5-2 10 10 0 0 1 5-13z" />
    </svg>
)

export default function Footer() {
    const { currency, setCurrency } = useCurrency()
    const [currencyOpen, setCurrencyOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setCurrencyOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [dropdownRef])

    return (
        <footer style={{
            background: '#020202',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            paddingTop: '100px',
            paddingBottom: '40px',
            color: '#888',
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                {/* Top Section: Brand + Stats */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '60px', marginBottom: '80px', justifyContent: 'space-between' }}>
                    <div style={{ flex: '1 1 300px', maxWidth: '380px' }}>
                        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '16px' }}>
                            <img src="/images/smarty.png" alt="Royal Tech Development" style={{ height: '34px' }} />
                            <span style={{
                                fontSize: '1.5rem',
                                fontWeight: '800',
                                color: '#fff',
                                letterSpacing: '-0.5px',
                                background: 'linear-gradient(90deg, #fff, #007bff)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}>
                                Royal Tech Development
                            </span>
                        </Link>
                        <p style={{ lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '24px', maxWidth: '340px' }}>
                            Premium cloud compute, dedicated servers, and game hosting infrastructure built for developers and gamers.
                        </p>
                        <div style={{ display: 'flex', gap: '14px' }}>
                            <a href="https://discord.gg/j6CZhqgHRy" target="_blank" rel="noopener noreferrer" style={{ color: '#5865F2', transition: 'opacity 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
                                <MessagesSquare size={22} fill="currentColor" />
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" style={{ color: '#E1306C', transition: 'opacity 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
                                <Instagram size={22} />
                            </a>
                            <a href="#" target="_blank" rel="noopener noreferrer" style={{ color: '#FF0000', transition: 'opacity 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'} onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}>
                                <Youtube size={22} />
                            </a>
                        </div>
                    </div>

                    <div style={{ flex: '2 1 500px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px' }}>
                        <FooterColumn title="Products" items={[
                            { label: 'Cloud VPS', href: '/vps', icon: <Server size={16} /> },
                            { label: 'Dedicated Servers', href: '/dedicated-servers', icon: <HardDrive size={16} /> },
                            { label: 'Web Hosting', href: '/web-hosting', icon: <Globe size={16} /> },
                            { label: 'Bot Hosting', href: '/bot-hosting', icon: <Bot size={16} /> },
                            { label: 'Game Hosting', href: '/game-hosting', icon: <LayoutGrid size={16} /> },
                            { label: 'DDoS Protection', href: '/ddos-protection', icon: <Shield size={16} /> },
                        ]} />
                        <FooterColumn title="Company" items={[
                            { label: 'About Us', href: '/about', icon: <Info size={16} /> },
                            { label: 'Contact', href: '/contact', icon: <Mail size={16} /> },
                            { label: 'Status', href: '/status', icon: <Activity size={16} /> },
                            { label: 'Trustpilot', href: 'https://www.trustpilot.com/review/royalweb.in', external: true, icon: <Star size={16} /> },
                        ]} />
                        <FooterColumn title="Legal" items={[
                            { label: 'Terms of Service', href: '/legal/terms-of-service', icon: <FileText size={16} /> },
                            { label: 'Privacy Policy', href: '/legal/privacy-policy', icon: <FileText size={16} /> },
                            { label: 'Refund Policy', href: '/legal/refund-policy', icon: <RotateCcw size={16} /> },
                            { label: 'DMCA Policy', href: '/legal/dmca', icon: <AlertTriangle size={16} /> },
                        ]} />
                        <FooterColumn title="Quick Links" items={[
                            { label: 'Billing Area', href: 'https://store.royalweb.in/', external: true, icon: <CreditCard size={16} /> },
                            { label: 'Open Ticket', href: 'https://store.royalweb.in/contact.php', external: true, icon: <Mail size={16} /> },
                            { label: 'Branding', href: '/legal/branding', icon: <Terminal size={16} /> },
                        ]} />
                    </div>

                    <div style={{ flex: '1 1 260px', maxWidth: '280px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', padding: '24px', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                <Clock size={18} color="#007bff" />
                                <span style={{ color: '#fff', fontSize: '0.9rem' }}>24/7 Support</span>
                            </div>
                            <p style={{ color: '#a0a0b0', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                                Tickets, live chat, and Discord support around the clock.
                            </p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', padding: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                                <Wifi size={18} color="#007bff" />
                                <span style={{ color: '#fff', fontSize: '0.9rem' }}>99.99% Uptime</span>
                            </div>
                            <p style={{ color: '#a0a0b0', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                                Enterprise-grade network with guaranteed availability.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Copyright + Currency */}
                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: '40px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '24px',
                }}>
                    <div style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                        <div style={{ color: '#888', marginBottom: '4px' }}>© 2026 Royal Tech Development, Inc. All rights reserved.</div>
                        <div style={{ color: '#666' }}>Developed with ❤️ by <span style={{ color: '#007bff', fontWeight: '600' }}>technobee_pro</span></div>
                    </div>

                    <div ref={dropdownRef} style={{ position: 'relative' }}>
                        <button
                            style={{
                                background: currencyOpen ? 'rgba(255,255,255,0.05)' : 'transparent',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '50px',
                                padding: '8px 18px',
                                color: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                cursor: 'pointer',
                                fontSize: '0.9rem',
                                transition: 'background 0.3s',
                            }}
                            onClick={() => setCurrencyOpen(!currencyOpen)}
                        >
                            <Globe size={16} color="#888" />
                            <span>{currency}</span>
                            <div style={{ display: 'flex', flexDirection: 'column', color: '#666', marginLeft: '4px' }}>
                                <ChevronDown size={14} style={{ transform: currencyOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
                            </div>
                        </button>

                        {currencyOpen && (
                            <div style={{
                                position: 'absolute',
                                bottom: 'calc(100% + 10px)',
                                right: 0,
                                background: '#111',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                padding: '8px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                minWidth: '120px',
                                zIndex: 10,
                            }}>
                                {Object.keys(currencyRates).map((curr) => (
                                    <button
                                        key={curr}
                                        onClick={() => { setCurrency(curr); setCurrencyOpen(false) }}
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
                </div>
            </div>
        </footer>
    )
}

function FooterColumn({ title, items }) {
    return (
        <div>
            <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: '800', marginBottom: '24px' }}>{title}</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {items.map((item) => (
                    <li key={item.label}>
                        <a
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                            style={{
                                color: '#888',
                                textDecoration: 'none',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '10px',
                                transition: 'color 0.2s',
                                fontSize: '0.95rem',
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = '#fff' }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = '#888' }}
                        >
                            {item.icon}
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}
