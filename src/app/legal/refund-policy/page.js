export default function RefundPolicyPage() {
    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            <section style={{
                padding: '100px 20px 60px',
                background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 100%)',
                overflow: 'hidden',
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px', textAlign: 'center', marginBottom: '50px' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                        Refund Policy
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
                            1. Refund Eligibility
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Refunds are considered on a case-by-case basis. The following guidelines apply to all Royal Tech Development services:
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            2. Game Hosting
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Game hosting services (Minecraft, Rust, GTA V/FiveM, Bot Hosting, Game Proxy) are generally <strong>non-refundable</strong> once provisioned, as resources are allocated immediately upon deployment. Exceptions may be made if the service cannot be delivered due to technical issues on our end.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            3. VPS and Dedicated Servers
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            VPS and dedicated server cancellations within <strong>7 days</strong> of purchase may be eligible for a prorated refund, provided the service has not been used in violation of our Terms of Service. After 7 days, no refunds are issued for unused time.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            4. Web Hosting
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Web hosting plans follow the same 7-day refund eligibility as VPS services. Domain registrations and SSL certificates are typically non-refundable once purchased.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            5. Non-Refundable Items
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            The following items are generally non-refundable:<br/><br/>
                            • Domain name registrations<br/>
                            • SSL certificates<br/>
                            • Setup fees (if any)<br/>
                            • Services terminated due to Terms of Service violations<br/>
                            • Game hosting services after provisioning<br/><br/>
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            6. How to Request a Refund
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            To request a refund, please open a support ticket through our billing portal at store.royalweb.in/contact.php. Include your order ID, service details, and reason for the refund request. Our team will review your request within 3-5 business days.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            7. Refund Processing
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Approved refunds are processed back to the original payment method. Processing time may vary depending on your payment provider (typically 5-10 business days).
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            8. Service Credit
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            In some cases, instead of a monetary refund, we may offer service credit to your billing account which can be used for future purchases.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            9. Contact Us
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            For any refund-related inquiries, please contact us at support@royalweb.in or open a ticket through our billing portal.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}