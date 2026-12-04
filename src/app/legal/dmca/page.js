export default function DMCAPage() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px', width: '100%', lineHeight: 1.8, color: '#888' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                    DMCA Policy
                </h1>
                <p style={{ color: '#666' }}>Last updated: December 2026</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                <p>Submit DMCA notices to <a href="mailto:dmca@royalweb.in" style={{ color: '#007bff' }}>dmca@royalweb.in</a> or open a support ticket.</p>
                <p style={{ marginTop: '24px' }}>Notices must identify the copyrighted work, infringing material, your contact info, and a good-faith statement.</p>
            </div>
        </div>
    )
}
