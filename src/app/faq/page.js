'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Mail, Shield, Clock, Globe, Terminal, Play, HelpCircle } from 'lucide-react'

const faqs = [
    {
        q: 'What payment methods do you accept?',
        a: 'We accept multiple payment methods through our billing area including PayPal, Credit/Debit cards (Visa, Mastercard, American Express), Skrill, Crypto (Bitcoin, Ethereum, USDT), and UPI for Indian customers. All payments are processed securely through our billing portal at store.royalweb.in.'
    },
    {
        q: 'Do you offer refunds?',
        a: 'Yes, we offer a 7-day refund policy for unused services. If you are not satisfied with our service within the first 7 days, you can open a support ticket to request a refund. Please note that certain services like domain registrations and setup fees may be non-refundable. Check our Refund Policy page for full details.'
    },
    {
        q: 'Is there a setup fee?',
        a: 'No, we do not charge any setup fees for any of our hosting plans. Whether you are deploying a VPS, game server, or web hosting plan, your server is provisioned instantly with no additional setup costs.'
    },
    {
        q: 'Can I upgrade my plan later?',
        a: 'Yes, you can upgrade your plan at any time through your billing area. Upgrades are applied instantly and you only pay the price difference for the remaining billing cycle. Downgrades can be requested at the end of your current billing period.'
    },
    {
        q: 'Do you provide DDoS protection?',
        a: 'Yes, all our services include enterprise-grade DDoS protection at no extra cost. Our network is backed by multi-Tbps DDoS mitigation that keeps your servers online even during large layer 3/4 and layer 7 attacks. Protection is active from the moment your server is deployed.'
    },
    {
        q: 'Where are your servers located?',
        a: 'We have datacenters in three strategic locations: USA (East Coast - 34.31.169.2), India (Mumbai - 138.252.100.1), and Singapore (Asia Pacific - 51.79.177.117). All locations are tier-3 certified with redundant power, cooling, and 24/7 physical security. You can choose your preferred location during deployment.'
    },
    {
        q: 'Is there a control panel?',
        a: 'Yes, we provide industry-standard control panels depending on your service type. Game hosting plans come with Pterodactyl panel for easy server management, while web hosting plans include cPanel. VPS and dedicated servers give you full root access with optional panel installation.'
    },
    {
        q: 'How long does setup take?',
        a: 'Most services are provisioned within 60 seconds of successful payment. Our automated provisioning system deploys your server instantly, and you will receive access details via email and in your billing area immediately after payment confirmation.'
    },
    {
        q: 'What is your uptime guarantee?',
        a: 'We guarantee 99.99% uptime across all our services and datacenter locations. Our infrastructure is built with redundant power, cooling, and network connections to ensure maximum availability. If we fail to meet our uptime guarantee, you may be eligible for service credits as per our SLA.'
    },
    {
        q: 'Can I host multiple game servers on one plan?',
        a: 'Yes, depending on your plan resources. Our game hosting plans specify the number of slots and ports included. You can run multiple game server instances on a single plan as long as you stay within your allocated RAM, CPU, and storage limits. Higher-tier plans allow more slots and ports.'
    },
    {
        q: 'Do you offer managed support?',
        a: 'We provide 24/7 technical support through tickets, live chat, and our Discord community. Our support team can help with server deployment, configuration, and troubleshooting. For advanced managed services including full server management, please contact our sales team for a custom quote.'
    },
    {
        q: 'How can I contact support?',
        a: 'You can reach our support team through multiple channels: submit a ticket via our billing area, join our Discord community for real-time chat, or email us directly. We aim to respond to all tickets within a few hours during business hours and provide 24/7 emergency support for critical issues.'
    },
    {
        q: 'Do you offer a free trial?',
        a: 'We do not offer free trials for most services due to resource costs. However, our pricing is very affordable starting from ₹49/month for bot hosting and ₹99/month for web hosting. You can test our services with a low-cost plan and upgrade as needed.'
    },
]

export default function FAQPage() {
    const [openIdx, setOpenIdx] = useState(null)

    const isOpen = (idx) => openIdx === idx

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
                            <HelpCircle size={14} color="#007bff" />
                            Help Center
                        </div>
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            fontWeight: '900',
                            lineHeight: 1.1,
                            margin: '0 0 20px 0',
                            letterSpacing: '-1px',
                            color: '#fff',
                        }}>
                            Frequently <span style={{ background: 'linear-gradient(90deg, #fff, #007bff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Asked Questions</span>
                        </h1>
                        <p style={{
                            fontSize: 'clamp(1rem, 1.5vw, 1.1rem)',
                            color: '#a0a0b0',
                            lineHeight: 1.7,
                            maxWidth: '600px',
                            margin: '0 auto',
                        }}>
                            Find answers to common questions about Royal Tech Development services, billing, and support.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ Accordion */}
            <section style={{ padding: '80px 20px', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {faqs.map((item, idx) => (
                            <div
                                key={idx}
                                style={{
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                }}
                                onClick={() => setOpenIdx(isOpen(idx) ? null : idx)}
                                onMouseEnter={() => { /* hover effect handled by CSS */ }}
                            >
                                <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <h3 style={{ fontSize: '1.05rem', fontWeight: '600', color: isOpen(idx) ? '#fff' : '#ccc', margin: 0, lineHeight: 1.5 }}>
                                        {item.q}
                                    </h3>
                                    <ChevronRight
                                        size={16}
                                        style={{
                                            transform: isOpen(idx) ? 'rotate(90deg)' : 'rotate(0deg)',
                                            color: isOpen(idx) ? '#007bff' : '#888',
                                            transition: 'transform 0.2s',
                                        }}
                                    />
                                </div>
                                {isOpen(idx) && (
                                    <div style={{ padding: '0 24px 20px', color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.8, borderTop: '1px solid rgba(255,255,255,0.03)' }}>
                                        {item.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Support */}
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
                            Still Need <span style={{ color: '#fff' }}>Help?</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', maxWidth: '500px', margin: 0 }}>
                            Can't find what you're looking for? Our support team is ready to assist you with any questions.
                        </p>
                        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                            <Link href="/contact" className="btn-secondary" style={{ background: '#fff', color: '#007bff', padding: '14px 32px', fontWeight: '700' }}>
                                Contact Support <ChevronRight size={18} />
                            </Link>
                            <a href="https://discord.gg/j6CZhqgHRy" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '14px 32px', fontWeight: '700' }}>
                                Join Discord
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}