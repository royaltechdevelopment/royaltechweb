'use client'

import Link from 'next/link'
import { Info, Mail, Phone, Shield, Globe, Activity, Rocket, Server } from 'lucide-react'

export default function AboutPage() {
    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <div className="badge" style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', textTransform: 'none', fontSize: '14px', padding: '6px 20px', marginBottom: '20px' }}>
                    About Us
                </div>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '20px', letterSpacing: '-1px' }}>
                    About <span style={{ color: '#007bff' }}>Royal Tech Development</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    Premium hosting infrastructure for developers, gamers, and businesses worldwide.
                </p>
            </div>

            {/* About Hero Image */}
            <div style={{ maxWidth: '1200px', margin: '0 auto 80px', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '400px',
                    background: 'linear-gradient(135deg, rgba(0, 123, 255, 0.1) 0%, rgba(0, 0, 0, 0.4) 100%)',
                    borderRadius: '30px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    overflow: 'hidden',
                }}>
                    <img
                        src="/images/vps12.png"
                        alt="Our Infrastructure"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: '30px',
                        left: '30px',
                        background: 'rgba(0, 0, 0, 0.6)',
                        padding: '20px 30px',
                        borderRadius: '16px',
                        backdropFilter: 'blur(4px)',
                    }}>
                        <div style={{ color: '#888', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                            Who We Are
                        </div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#fff' }}>
                            Royal Tech Development
                        </div>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '80px' }}>
                <AboutCard icon={<Rocket size={32} color="#007bff" />} title="Our Mission" desc="Delivering reliable, fast, and affordable hosting that empowers communities to grow." />
                <AboutCard icon={<Globe size={32} color="#007bff" />} title="Global Network" desc="Datacenters across USA, India, and Singapore for low-latency connectivity." />
                <AboutCard icon={<Activity size={32} color="#007bff" />} title="24/7 Support" desc="Expert support available around the clock via tickets and Discord." />
                <AboutCard icon={<Server size={32} color="#007bff" />} title="Premium Hardware" desc="Latest Intel & AMD processors with NVMe storage for maximum performance." />
            </div>

            {/* CTA */}
            <div style={{
                background: 'linear-gradient(135deg, #007bff 0%, #5d2df5 100%)',
                borderRadius: '30px',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#fff', marginBottom: '16px' }}>
                    Ready to get started?
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginBottom: '24px', maxWidth: '500px', margin: '0 auto' }}>
                    Join thousands who trust Royal Tech Development for their infrastructure.
                </p>
                <Link href="/vps" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '16px 40px', fontWeight: '700' }}>
                    Deploy Your Server
                </Link>
            </div>
        </div>
    )
}

function AboutCard({ icon, title, desc }) {
    return (
        <div style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ color: '#007bff', width: '48px', height: '48px', background: 'rgba(0,123,255,0.1)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {icon}
            </div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{title}</h3>
            <p style={{ color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>{desc}</p>
        </div>
    )
}
