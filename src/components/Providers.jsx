'use client'

import { CurrencyProvider } from '@/context/CurrencyContext'

export function Providers({ children }) {
    return (
        <CurrencyProvider>
            {children}
        </CurrencyProvider>
    )
}
