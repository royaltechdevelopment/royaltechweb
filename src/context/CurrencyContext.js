'use client'

import React, { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const currencyRates = {
    USD: { symbol: '$', rate: 1, suffix: '/mo' },
    EUR: { symbol: '€', rate: 0.92, suffix: '/mo' },
    INR: { symbol: '₹', rate: 83.5, suffix: '/mo' }
};

export function CurrencyProvider({ children }) {
    const [currency, setCurrency] = useState('INR');

    useEffect(() => {
        const saved = localStorage.getItem('royalweb_currency');
        if (saved && currencyRates[saved]) {
            setCurrency(saved);
        }
    }, []);

    const updateCurrency = (c) => {
        if (currencyRates[c]) {
            setCurrency(c);
            localStorage.setItem('royalweb_currency', c);
        }
    };

    const formatPrice = (baseInrAmount) => {
        const usdPrice = baseInrAmount / currencyRates['INR'].rate;
        const converted = usdPrice * currencyRates[currency].rate;

        if (currency === 'INR') {
            return `${currencyRates[currency].symbol}${Math.round(converted)}`;
        }
        return `${currencyRates[currency].symbol}${converted.toFixed(2)}`;
    };

    return (
        <CurrencyContext.Provider value={{ currency, setCurrency: updateCurrency, formatPrice, currencyRates }}>
            {children}
        </CurrencyContext.Provider>
    );
}

export function useCurrency() {
    return useContext(CurrencyContext);
}
