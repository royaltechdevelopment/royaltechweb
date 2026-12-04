export default function BrandingPage() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px', width: '100%', lineHeight: 1.8, color: '#888' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                    Branding Guidelines
                </h1>
                <p style={{ color: '#666' }}>Using the Royal Tech Development brand.</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                <p>Always write our name as "Royal Tech Development." Primary color: <span style={{ color: '#007bff', fontWeight: '700' }}>#007bff</span>.</p>
                <p style={{ marginTop: '24px' }}>Do not modify our logo or imply endorsement without written permission.</p>
            </div>
        </div>
    )
}
