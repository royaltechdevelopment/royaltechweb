'use client'

import Link from 'next/link'
import { Info, Mail, Phone, Shield, Globe, Activity, Rocket, Server, Users, Award, Code, Zapper, Target, ChevronRight } from 'lucide-react'

export default function AboutPage() {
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
                            <Info size={14} color="#007bff" />
                            About Us
                        </div>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '900',
                            lineHeight: 1.1,
                            margin: '0 0 20px 0',
                            letterSpacing: '-1px',
                            color: '#fff',
                        }}>
                            About <span style={{ background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Royal Tech Development</span>
                        </h1>
                        <p style={{
                            fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                            color: '#a0a0b0',
                            lineHeight: 1.7,
                            maxWidth: '600px',
                            margin: '0 auto',
                        }}>
                            Premium hosting infrastructure for developers, gamers, and businesses worldwide. We deliver reliable, fast, and affordable cloud compute with enterprise-grade DDoS protection.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div>
                            <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '20px', letterSpacing: '-1px', color: '#fff' }}>
                                Our <span style={{ color: '#007bff' }}>Story</span>
                            </h2>
                            <p style={{ color: '#a0a0b0', fontSize: '1rem', lineHeight: 1.8, marginBottom: '24px' }}>
                                Royal Tech Development was founded with a simple mission: to make high-performance cloud infrastructure accessible to everyone. From Minecraft servers to enterprise VPS, we provide the power and reliability you need without the enterprise price tag.
                            </p>
                            <p style={{ color: '#a0a0b0', fontSize: '1rem', lineHeight: 1.8, marginBottom: '24px' }}>
                                Today, we serve thousands of customers across USA, India, and Singapore with datacenters that meet tier-3 standards, 24/7 expert support, and hardware that's built for performance.
                            </p>
                            <Link href="/contact" className="btn-secondary" style={{ padding: '12px 32px', fontSize: '0.95rem' }}>
                                Contact Us <ChevronRight size={18} />
                            </Link>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '450px',
                                height: '400px',
                                background: 'linear-gradient(135deg, rgba(0,123,255,0.15) 0%, rgba(0,0,0,0.3) 100%)',
                                borderRadius: '32px',
                                border: '1px solid rgba(255,255,255,0.08)',
                                overflow: 'hidden',
                                boxShadow: '0 40px 80px -20px rgba(0,0,0,0.6)',
                            }}>
                                <img
                                    src="/images/vps12.png"
                                    alt="Our Infrastructure"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9, display: 'block' }}
                                />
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
                                        Who We Are
                                    </div>
                                    <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#fff', background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                        Royal Tech Development
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Company Stats */}
            <section style={{ padding: '80px 20px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px', color: '#fff' }}>
                            Trusted by <span style={{ color: '#007bff' }}>Thousands</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            Numbers that speak about our commitment to quality.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                        {[
                            { value: '10K+', label: 'Active Servers', icon: <Server size={28} color="#007bff" /> },
                            { value: '3', label: 'Datacenters', icon: <Globe size={28} color="#007bff" /> },
                            { value: '99.99%', label: 'Uptime', icon: <Shield size={28} color="#007bff" /> },
                            { value: '24/7', label: 'Support', icon: <Activity size={28} color="#007bff" /> },
                        ].map((stat, idx) => (
                            <div key={idx} style={{ textAlign: 'center', padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ color: '#007bff', marginBottom: '12px' }}>{stat.icon}</div>
                                <div style={{ fontSize: '2rem', fontWeight: '900', color: '#fff', marginBottom: '8px' }}>{stat.value}</div>
                                <div style={{ color: '#a0a0b0', fontSize: '0.9rem' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px', color: '#fff' }}>
                            Why <span style={{ color: '#007bff' }}>Choose Us?</span>
                        </h2>
                        <p style={{ color: '#a0a0b0', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
                            We go beyond basic hosting to deliver exceptional value.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                        {[
                            { icon: <Rocket size={32} color="#007bff" />, title: 'Our Mission', desc: 'Delivering reliable, fast, and affordable hosting that empowers communities to grow.' },
                            { icon: <Globe size={32} color="#007bff" />, title: 'Global Network', desc: 'Datacenters across USA, India, and Singapore for low-latency connectivity.' },
                            { icon: <Activity size={32} color="#007bff" />, title: '24/7 Support', desc: 'Expert support available around the clock via tickets and Discord.' },
                            { icon: <Server size={32} color="#007bff" />, title: 'Premium Hardware', desc: 'Latest Intel & AMD processors with NVMe storage for maximum performance.' },
                            { icon: <Shield size={32} color="#007bff" />, title: 'DDoS Protected', desc: 'Multi-Tbps DDoS mitigation included on all plans at no extra cost.' },
                            { icon: <Users size={32} color="#007bff" />, title: 'Community Focused', desc: 'Built for gamers, developers, and businesses who need reliable infrastructure.' },
                        ].map((f, idx) => (
                            <div key={idx} style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ color: '#007bff', width: '48px', height: '48px', background: 'rgba(0,123,255,0.1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {f.icon}
                                </div>
                                <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{f.title}</h3>
                                <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{f.desc}</p>
                            </div>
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
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', margin: 0 }}>
                            Ready to <span style={{ color: '#fff' }}>Launch?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', maxWidth: '500px', margin: 0 }}>
                            Join thousands who trust Royal Tech Development for their infrastructure.
                        </p>
                        <Link href="/vps" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '16px 40px', fontWeight: '700' }}>
                            Deploy Your Server
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}