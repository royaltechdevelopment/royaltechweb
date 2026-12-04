'use client'

import { motion } from 'framer-motion'
import React from 'react'

const logos = [
    { name: 'Azure', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/azure.png' },
    { name: 'AWS', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/aws.png' },
    { name: 'Intel', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/intel.png' },
    { name: 'AMD', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/amd.png' },
    { name: 'Nvidia', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/nvidia.png' },
    { name: 'Cloudflare', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/cloudflare.png' },
    { name: 'OVH', url: 'https://ovh.github.io/manager/ovhcloud-logo.webp' },
    { name: 'Oracle', url: 'https://pub-854609f2a7264b88ad2ab96f665c95f2.r2.dev/webassests/oracle.png' },
]

export default function LogoSlider() {
    return (
        <div style={{ padding: '40px 0', overflow: 'hidden' }}>
            <div style={{ position: 'relative', display: 'flex', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                <motion.div
                    animate={{ x: ['0%', '-25%'] }}
                    transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}
                    style={{ display: 'flex', alignItems: 'center', willChange: 'transform' }}
                >
                    {[...logos, ...logos, ...logos].map((logo, index) => (
                        <React.Fragment key={index}>
                            <div style={{ margin: '0 28px', display: 'flex', alignItems: 'center' }}>
                                <img
                                    src={logo.url}
                                    alt={logo.name}
                                    style={{ height: '40px', width: 'auto', maxWidth: '140px', objectFit: 'contain', opacity: 0.55 }}
                                />
                            </div>
                            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)' }} />
                        </React.Fragment>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}
