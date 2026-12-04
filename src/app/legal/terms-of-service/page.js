export default function TermsOfServicePage() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px', width: '100%', lineHeight: 1.8, color: '#888' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                    Terms of Service
                </h1>
                <p style={{ color: '#666' }}>Last updated: December 2026</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                <p>By using Royal Tech Development services, you agree to these Terms. Hosting illegal content or conducting attacks is prohibited.</p>
                <p style={{ marginTop: '24px' }}>All services billed in advance via store.royalweb.in. Failure to pay may result in suspension.</p>
                <p style={{ marginTop: '24px' }}>We reserve the right to terminate service for violations without refund.</p>
                <p style={{ marginTop: '24px' }}>Royal Tech Development is not liable for indirect or consequential damages.</p>
            </div>
        </div>
    )
}
