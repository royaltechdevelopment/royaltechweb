export default function PrivacyPolicyPage() {
    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            <section style={{
                padding: '100px 20px 60px',
                background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 100%)',
                overflow: 'hidden',
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px', textAlign: 'center', marginBottom: '50px' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                        Privacy Policy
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
                            1. Information We Collect
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We collect information you provide directly to us, including:<br/><br/>
                            • Personal information: name, email address, phone number<br/>
                            • Account information: username, password, billing details<br/>
                            • Payment information: processed securely by our payment partners<br/>
                            • Usage data: IP address, browser type, service usage statistics<br/><br/>
                            We do not collect sensitive personal data unless voluntarily provided.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            2. How We Use Your Information
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We use your information to:<br/><br/>
                            • Provision and manage your hosting services<br/>
                            • Process payments and issue invoices<br/>
                            • Provide customer support and technical assistance<br/>
                            • Send service updates, security alerts, and promotional offers<br/>
                            • Improve our services and prevent fraudulent activity<br/><br/>
                            We do not sell your personal information to third parties.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            3. Information Sharing
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We may share your information with:<br/><br/>
                            • Payment processors (to process transactions)<br/>
                            • Service providers (to deliver hosting infrastructure)<br/>
                            • Legal authorities (when required by law)<br/><br/>
                            We do not share your data with marketers or unrelated third parties.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            4. Data Security
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We implement industry-standard security measures to protect your information, including encryption, secure servers, and access controls. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            5. Your Rights
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            You have the right to:<br/><br/>
                            • Access the personal information we hold about you<br/>
                            • Request correction of inaccurate data<br/>
                            • Request deletion of your personal data<br/>
                            • Withdraw consent for processing where applicable<br/><br/>
                            To exercise these rights, contact us at support@royalweb.in.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            6. Cookies and Tracking
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Our website may use cookies to enhance your browsing experience, remember preferences, and analyze traffic. You can control cookie preferences through your browser settings.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            7. Changes to This Policy
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last modified" date. We encourage you to review this policy periodically.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            8. Contact Us
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            If you have questions about this Privacy Policy or our data practices, please contact us at support@royalweb.in or open a support ticket through our billing portal.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}