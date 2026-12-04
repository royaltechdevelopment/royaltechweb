'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const faqs = [
    { q: 'What payment methods do you accept?', a: 'PayPal, credit/debit cards, Skrill, and other popular methods via our billing area.' },
    { q: 'Do you offer refunds?', a: 'Yes, subject to our Refund Policy. Open a ticket before disputing.' },
    { q: 'Is there a setup fee?', a: 'Some VPS plans include a one-time setup fee. Game plans typically do not.' },
    { q: 'Can I upgrade my plan?', a: 'Yes, upgrade anytime through your billing area.' },
    { q: 'Do you provide DDoS protection?', a: 'Yes, all services include DDoS protection.' },
    { q: 'Where are servers located?', a: 'USA, India, and Singapore.' },
    { q: 'Is there a control panel?', a: 'Pterodactyl for games, cPanel for web hosting.' },
    { q: 'How long does setup take?', a: 'Most services within 60 seconds of payment.' },
]

export default function FAQPage() {
    const [openIdx, setOpenIdx] = useState(null)

    const isOpen = (idx) => openIdx === idx

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Help <span style={{ color: '#007bff' }}>Center</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Answers to common questions.
                </p>
            </div>

            <div style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {faqs.map((item, idx) => (
                    <div
                        key={idx}
                        style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            cursor: 'pointer',
                        }}
                        onClick={() => setOpenIdx(isOpen(idx) ? null : idx)}
                    >
                        <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '1.05rem', fontWeight: '600', color: isOpen(idx) ? '#fff' : '#ccc', margin: 0 }}>
                                {item.q}
                            </h3>
                            <ChevronRight
                                size={16}
                                style={{
                                    transform: isOpen(idx) ? 'rotate(90deg)' : 'rotate(0deg)',
                                    color: isOpen(idx) ? '#007bff' : '#888',
                                }}
                            />
                        </div>
                        {isOpen(idx) && (
                            <div style={{ padding: '0 24px 20px', color: '#a0a0b0', fontSize: '0.95rem', lineHeight: 1.6 }}>
                                {item.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: '60px',
                background: 'rgba(255,255,255,0.02)',
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                padding: '60px',
                textAlign: 'center',
            }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>
                    Still Need Help? <span style={{ color: '#007bff' }}>Contact Us</span>
                </h2>
                <p style={{ color: '#a0a0b0', marginBottom: '30px', maxWidth: '500px', margin: '0 auto' }}>
                    Can't find what you're looking for? Our support team is here.
                </p>
                <Link href="/contact" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                    Contact Support <ChevronRight size={18} />
                </Link>
            </div>
        </div>
    )
}
