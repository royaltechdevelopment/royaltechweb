export default function PrivacyPolicyPage() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px', width: '100%', lineHeight: 1.8, color: '#888' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                    Privacy Policy
                </h1>
                <p style={{ color: '#666' }}>Last updated: December 2026</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                <p>We collect information you provide (name, email, payment details) to operate our services.</p>
                <p style={{ marginTop: '24px' }}>We do not sell your personal information. Data may be shared with payment processors.</p>
                <p style={{ marginTop: '24px' }}>You may request access, correction, or deletion of your data via support.</p>
            </div>
        </div>
    )
}
