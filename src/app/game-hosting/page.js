'use client'

import { motion } from 'framer-motion'
import { Gamepad2, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useCurrency } from '@/context/CurrencyContext'

const games = [
    { id: 1, name: 'Minecraft', img: 'https://image.api.playstation.com/vulcan/ap/rnd/202501/2317/8ab33f6761dc6ecd2f703a7e4cfb84f4548324620e4ef9c0.png', price: 140, href: '/minecraft' },
    { id: 2, name: 'Rust', img: 'https://images.squarespace-cdn.com/content/v1/602d246245658135031e4b2a/3377e689-cdd2-4701-ae01-3c1ece0e0e43/1920x1080+Base.png', price: 140, href: '/rust' },
    { id: 3, name: 'FiveM', img: 'https://www.cyberludus.com/content/uploads/2013/09/gta5-proprieta-acquistabili.jpg', price: 140, href: '/gta5' },
    { id: 4, name: 'Palworld', img: 'https://image.api.playstation.com/vulcan/ap/rnd/202405/2108/d976f5d6313a7174e5341d3a5e3f21559f56f86f40a71d2f.png', price: null, href: '#' },
    { id: 5, name: 'Ark: Survival', img: 'https://cdn1.epicgames.com/ark/offer/EGS_ARKSurvivalEvolved_StudioWildcard_S1-2560x1440-c316afb7c33a9dfb892eef6b99169e43.jpg', price: null, href: '#' },
]

export default function GameHostingPage() {
    const { formatPrice } = useCurrency()

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '100px 20px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', letterSpacing: '-1px' }}>
                    Game <span style={{ color: '#007bff' }}>Universe</span>
                </h1>
                <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                    Deploy your favorite game server in seconds.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                {games.map((g) => (
                    <motion.div
                        key={g.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            background: 'rgba(255,255,255,0.02)',
                            borderRadius: '24px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            overflow: 'hidden',
                            transition: 'all 0.3s',
                        }}
                        whileHover={{ borderColor: 'rgba(0,123,255,0.4)' }}
                    >
                        <div style={{ position: 'relative', height: '200px' }}>
                            <img src={g.img} alt={g.name} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)' }} />
                            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px' }}>
                                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{g.name}</div>
                                {g.price && (
                                    <div style={{ fontSize: '1rem', color: '#007bff', fontWeight: '800', marginTop: '6px' }}>
                                        {formatPrice(g.price)} /mo
                                    </div>
                                )}
                            </div>
                        </div>
                        <div style={{ padding: '24px' }}>
                            {g.price ? (
                                <Link href={g.href} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '10px' }}>
                                    Order Now <ChevronRight size={16} />
                                </Link>
                            ) : (
                                <div style={{ color: '#888', fontSize: '0.9rem', textAlign: 'center' }}>Coming Soon</div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
