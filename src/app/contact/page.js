'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, MessagesSquare, Ticket, Clock, MapPin, Phone, Globe, Link as LinkIcon } from 'lucide-react'

export default function ContactPage() {
    const [formSubmitted, setFormSubmitted] = useState(false)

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
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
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
                            <Mail size={14} color="#007bff" />
                            Contact Us
                        </div>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '900',
                            lineHeight: 1.1,
                            margin: '0 0 20px 0',
                            letterSpacing: '-1px',
                            color: '#fff',
                        }}>
                            Contact <span style={{ background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Us</span>
                        </h1>
                        <p style={{
                            fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                            color: '#a0a0b0',
                            lineHeight: 1.7,
                            maxWidth: '600px',
                            margin: '0 auto',
                        }}>
                            Have questions? Reach out through any channel below. Our support team is ready to help you.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                        {formSubmitted ? (
                            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                                <div style={{ color: '#22c55e', fontSize: '48px', marginBottom: '20px' }}>✓</div>
                                <h2 style={{ fontSize: '2rem', fontWeight: '900', color: '#fff', marginBottom: '12px' }}>
                                    Message Sent!
                                </h2>
                                <p style={{ color: '#a0a0b0', fontSize: '1rem' }}>
                                    Thank you for contacting us. Our support team will get back to you soon.
                                </p>
                                <button onClick={() => setFormSubmitted(false)} className="btn-secondary" style={{ marginTop: '24px', padding: '12px 32px' }}>
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <div style={{ padding: '40px', background: 'rgba(15,15,20,0.4)', borderRadius: '28px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h2 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', marginBottom: '24px' }}>
                                    Send Us a <span style={{ color: '#007bff' }}>Message</span>
                                </h2>
                                <form onSubmit={(e) => {
                                    e.preventDefault()
                                    setFormSubmitted(true)
                                }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div>
                                        <label style={{ display: 'block', color: '#fff', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="John Doe"
                                            style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', fontSize: '0.95rem' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', color: '#fff', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            placeholder="john@example.com"
                                            style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', fontSize: '0.95rem' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', color: '#fff', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
                                            Subject
                                        </label>
                                        <select
                                            required
                                            style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', fontSize: '0.95rem' }}
                                        >
                                            <option value="general">General Inquiry</option>
                                            <option value="billing">Billing & Payments</option>
                                            <option value="technical">Technical Support</option>
                                            <option value="abuse">Abuse Report</option>
                                            <option value="partnership">Partnership</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', color: '#fff', fontSize: '0.9rem', fontWeight: '600', marginBottom: '8px' }}>
                                            Message
                                        </label>
                                        <textarea
                                            required
                                            rows="5"
                                            placeholder="How can we help you?"
                                            style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff', fontSize: '0.95rem', resize: 'vertical' }}
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontWeight: '700' }}>
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Contact Methods */}
            <section style={{ padding: '80px 20px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px', color: '#fff' }}>
                            Other <span style={{ color: '#007bff' }}>Ways to Reach Us</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Choose your preferred contact method.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                        {[
                            { title: 'Live Chat', desc: 'Instant help from our team, 24/7.', href: '/contact', external: false, icon: <MessagesSquare size={32} color="#007bff" />, label: 'Start Chat' },
                            { title: 'Submit Ticket', desc: 'Detailed technical support for complex issues.', href: 'https://store.royalweb.in/contact.php', external: true, icon: <Ticket size={32} color="#007bff" />, label: 'Open Ticket' },
                            { title: 'Billing Area', desc: 'Manage your account, invoices, and payments.', href: 'https://store.royalweb.in/', external: true, icon: <Globe size={32} color="#007bff" />, label: 'Visit Billing' },
                            { title: 'Discord Community', desc: 'Join our community for support and announcements.', href: 'https://discord.gg/j6CZhqgHRy', external: true, icon: <Globe size={32} color="#5865F2" />, label: 'Join Discord' },
                        ].map((item, idx) => (
                            <div key={idx} style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ color: '#007bff', width: '48px', height: '48px', background: 'rgba(0,123,255,0.1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {item.icon}
                                </div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{item.title}</h3>
                                <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{item.desc}</p>
                                {item.external ? (
                                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.9rem', width: 'fit-content' }}>
                                        {item.label}
                                    </a>
                                ) : (
                                    <Link href={item.href} className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.9rem', width: 'fit-content' }}>
                                        {item.label}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Office Info */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '24px', letterSpacing: '-1px', color: '#fff' }}>
                                Company <span style={{ color: '#007bff' }}>Information</span>
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <ContactInfoRow icon={<MapPin size={20} color="#007bff" />} label="Address" value="Royal Tech Development, India" />
                                <ContactInfoRow icon={<Phone size={20} color="#007bff" />} label="Phone" value="+91 XXXXXXXXXX" />
                                <ContactInfoRow icon={<Mail size={20} color="#007bff" />} label="Email" value="support@royalweb.in" />
                                <ContactInfoRow icon={<Clock size={20} color="#007bff" />} label="Hours" value="24/7 Support Available" />
                                <ContactInfoRow icon={<LinkIcon size={20} color="#007bff" />} label="Billing" value="store.royalweb.in" />
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '450px',
                                height: '300px',
                                background: 'linear-gradient(135deg, rgba(0,123,255,0.15) 0%, rgba(0,0,0,0.3) 100%)',
                                borderRadius: '32px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                overflow: 'hidden',
                                boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#a0a0b0',
                                fontSize: '1.1rem',
                            }}>
                                📍 Our Office Location
                            </div>
                        </div>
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
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', margin: 0 }}>
                            Need <span style={{ color: '#fff' }}>Immediate Help?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', maxWidth: '500px', margin: 0 }}>
                            Join our Discord community for instant support and announcements.
                        </p>
                        <a href="https://discord.gg/j6CZhqgHRy" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '16px 40px', fontWeight: '700' }}>
                            Join Discord
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

function ContactInfoRow({ icon, label, value }) {
    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <div style={{ color: '#007bff', width: '40px', height: '40px', background: 'rgba(0,123,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {icon}
            </div>
            <div>
                <div style={{ fontSize: '0.85rem', color: '#888', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '4px' }}>{label}</div>
                <div style={{ color: '#fff', fontSize: '1rem', fontWeight: '600' }}>{value}</div>
            </div>
        </div>
    )
}