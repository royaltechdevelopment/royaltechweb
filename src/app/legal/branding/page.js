export default function BrandingPage() {
    return (
        <div style={{ minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
            <section style={{
                padding: '100px 20px 60px',
                background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0f1a 100%)',
                overflow: 'hidden',
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px', textAlign: 'center', marginBottom: '50px' }}>
                    <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                        Branding Guidelines
                    </h1>
                    <p style={{ color: '#a0a0b0', fontSize: '1.1rem' }}>
                        Using the Royal Tech Development brand.
                    </p>
                </div>
            </section>

            <section style={{ padding: '80px 20px' }}>
                <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{ background: 'rgba(15,15,20,0.4)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            1. Company Name
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Always write our name as <strong>"Royal Tech Development"</strong>. Do not abbreviate to "RTD" or "RoyalTech" in formal contexts. Use proper capitalization with each word capitalized.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            2. Primary Color
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Our primary brand color is:<br/><br/>
                            <strong>Blue:</strong> #007bff<br/><br/>
                            Use this color for primary buttons, links, accents, and highlights. Secondary colors include white (#ffffff), dark background (#0a0a0f), and accent purple (#5d2df5).
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            3. Logo Usage
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Do not modify our logo, change its colors, stretch, or distort it. Always use the official logo files provided. Do not imply endorsement, partnership, or affiliation with Royal Tech Development without written permission.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            4. Typography
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Our primary typeface is a clean, modern sans-serif. Use clear, readable fonts in all communications. Headlines should be bold and prominent; body text should be easy to read with adequate line spacing.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            5. Tone of Voice
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            Communicate in a professional, helpful, and friendly tone. Avoid overly technical jargon when speaking to customers. Be clear, concise, and customer-focused in all communications.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            6. Prohibited Uses
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            You may not:<br/><br/>
                            • Use our name or logo to imply endorsement without permission<br/>
                            • Use our branding in connection with illegal or harmful activities<br/>
                            • Modify or create derivative works of our logo<br/>
                            • Use confusingly similar names or marks<br/><br/>
                            Violations may result in legal action.
                        </p>

                        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#fff', marginBottom: '20px', letterSpacing: '-0.5px' }}>
                            7. Contact Us
                        </h2>
                        <p style={{ color: '#a0a0b0', lineHeight: 1.8, marginBottom: '24px' }}>
                            For branding inquiries, partnership requests, or permission to use our logo, please contact us at support@royalweb.in.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}