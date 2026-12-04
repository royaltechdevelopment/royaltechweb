import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Providers } from '@/components/Providers'

export const metadata = {
    title: 'Royal Tech Development | Premium Server Infrastructure',
    description: 'Scalable cloud compute, dedicated servers, and ultra-fast game hosting solutions powered by Royal Tech Development.',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/images/smarty.png" type="image/png" sizes="16x16" />
            </head>
            <body>
                <Providers>
                    <Navbar />
                    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                        {children}
                    </main>
                    <Footer />
                </Providers>
            </body>
        </html>
    )
}
