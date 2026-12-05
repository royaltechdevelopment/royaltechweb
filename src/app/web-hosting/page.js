'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, ChevronRight, Globe, HardDrive, Shield, Zap } from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'

export default function WebHostingPage() {
    const { formatPrice, currencyRates, currency } = useCurrency()

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
                <div>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                        Web <span style={{ color: '#007bff' }}>Hosting</span>
                    </h1>
                    <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                        cPanel optimized hosting with SSD storage, free SSL, and one-click installs. Perfect for websites and blogs.
                    </p>
                </div>
                <Link href="https://store.royalweb.in/index.php?rp=/store/web-hosting" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '12px 28px' }}>
                    Order Now <ChevronRight size={18} />
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                <WebFeature icon={<Globe size={24} />} title="cPanel Included" desc="Industry standard control panel." />
                <WebFeature icon={<HardDrive size={24} />} title="SSD Storage" desc="Fast storage for your website." />
                <WebFeature icon={<Shield size={24} />} title="Free SSL" desc="Secure your site with HTTPS." />
                <WebFeature icon={<Zap size={24} />} title="One-Click Installs" desc="WordPress, Joomla, and more." />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '60px' }}>
                {[
                    { plan: 'Starter', price: 99, popular: false, specs: '1 Website · 2 GB RAM', features: ['10 GB SSD', 'Free SSL', 'cPanel', 'Weekly Backup'] },
                    { plan: 'Standard', price: 199, popular: true, specs: '5 Websites · 4 GB RAM', features: ['50 GB SSD', 'Free SSL', 'cPanel', 'Daily Backup'] },
                    { plan: 'Pro', price: 349, popular: false, specs: '10 Websites · 8 GB RAM', features: ['100 GB SSD', 'Free SSL', 'cPanel', 'Daily Backup'] },
                    { plan: 'Enterprise', price: 599, popular: false, specs: 'Unlimited · 16 GB RAM', features: ['200 GB SSD', 'Free SSL', 'cPanel', 'Daily Backup'] },
                ].map((p, idx) => (
                    <WebCard key={idx} p={p} formatPrice={formatPrice} currencyRates={currencyRates} currency={currency} />
                ))}
            </div>
        </div>
    )
}

function WebFeature({ icon, title, desc }) {
    return (
        <div style={{ padding: '28px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ color: '#007bff', marginBottom: '12px' }}>{icon}</div>
            <h4 style={{ fontWeight: '800', color: '#fff', marginBottom: '8px' }}>{title}</h4>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>{desc}</p>
        </div>
    )
}

function WebCard({ p, formatPrice, currencyRates, currency }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
                padding: '40px 32px',
                borderRadius: '28px',
                background: p.popular ? 'linear-gradient(135deg, rgba(0,123,255,0.2) 0%, rgba(0,0,0,0.3) 100%)' : 'rgba(255,255,255,0.02)',
                border: p.popular ? '1px solid rgba(0,123,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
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
                }}>
                    POPULAR
                </div>
            )}
            <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '10px' }}>{p.plan}</h3>
            <div style={{ fontSize: '2.4rem', fontWeight: '900', color: '#fff', marginBottom: '4px' }}>
                {formatPrice(p.price)}
                <span style={{ fontSize: '1rem', color: '#a0a0b0', fontWeight: '500' }}>{currencyRates[currency]?.suffix || '/mo'}</span>
            </div>
            <div style={{ fontSize: '0.85rem', color: '#888', marginBottom: '24px' }}>{p.specs}</div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px', flex: 1 }}>
                {p.features.map((f, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c0c0c0', fontSize: '0.9rem' }}>
                        <CheckCircle2 size={14} color="#007bff" />
                        {f}
                    </li>
                ))}
            </ul>
            <a href="https://store.royalweb.in/index.php?rp=/store/web-hosting" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px' }}>
                Get Started <ChevronRight size={18} />
            </a>
        </motion.div>
    )
}
