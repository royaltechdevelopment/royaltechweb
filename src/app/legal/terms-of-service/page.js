export default function TermsOfServicePage() {
    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            <section style={{
                padding: '100px 20px 60px',
                background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 100%)',
                overflow: 'hidden',
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px', textAlign: 'center', marginBottom: '50px' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                        Terms of Service
                    </h1>
                    <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                        Last updated: December 2026
                    </p>
                </div>
            </section>

            <section style={{ padding: '80px 20px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ background: 'rgba(15,15,20,0.4)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            1. Acceptance of Terms
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            By accessing and using Royal Tech Development services ("we", "us", "our"), you agree to be bound by these Terms of Service. If you do not agree, please discontinue use immediately.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            2. Services Provided
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We provide cloud VPS, dedicated servers, web hosting, game hosting, bot hosting, DDoS protection, and game proxy services. All services are provisioned through our billing portal at store.royalweb.in. Service specifications, pricing, and availability are subject to change without notice.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            3. Acceptable Use Policy
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            You agree not to use our services for any illegal purpose, including but not limited to:<br/><br/>
                            • Hosting or distributing illegal content<br/>
                            • Conducting DDoS attacks or any form of cyber attack<br/>
                            • Spamming or unsolicited bulk email<br/>
                            • Phishing or fraudulent activities<br/>
                            • Copyright infringement without authorization<br/>
                            • Any activity that violates local, state, or international laws<br/><br/>
                            Violation of this policy may result in immediate service termination without refund.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            4. Billing and Payments
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            All services are billed in advance. Payments are processed through our secure billing portal. We accept PayPal, Credit/Debit cards, Crypto, Skrill, and UPI. Failure to pay may result in service suspension. Prices are displayed in INR and other currencies as selected.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            5. Refunds
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: '1.8', marginBottom: '24px' }}>
                            Refunds are handled on a case-by-case basis as outlined in our Refund Policy. Game hosting services are generally non-refundable once provisioned. VPS cancellations within 7 days may be eligible for a prorated refund.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            6. Service Availability and Uptime
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We guarantee 99.99% uptime for all services. While we strive to maintain continuous operation, occasional maintenance or unforeseen issues may cause temporary downtime. We are not liable for indirect or consequential damages resulting from service interruptions.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            7. Termination
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We reserve the right to suspend or terminate your account and services at any time, with or without notice, for violation of these Terms or for any other reason. Upon termination, all data associated with your account may be permanently deleted.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            8. Limitation of Liability
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Royal Tech Development is not liable for any indirect, incidental, special, or consequential damages arising out of or in connection with our services. Our total liability shall not exceed the amount you have paid for the affected service.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            9. Governing Law
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            These Terms are governed by and construed in accordance with the laws of India. Any disputes shall be resolved in the courts located in India.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            10. Contact Us
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            If you have any questions about these Terms of Service, please contact us at support@royalweb.in or open a support ticket through our billing portal.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}