export default function RefundPolicyPage() {
    const RotateCcw = () => null
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '100px 20px', width: '100%', lineHeight: 1.8, color: '#888' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '12px', color: '#fff', letterSpacing: '-1px' }}>
                    Refund Policy
                </h1>
                <p style={{ color: '#666' }}>Last updated: December 2026</p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px' }}>
                <p>Refunds considered case-by-case. Game hosting is generally non-refundable once provisioned.</p>
                <p style={{ marginTop: '24px' }}>VPS cancellations within 7 days may be eligible for prorated refund.</p>
                <p style={{ marginTop: '24px' }}>Open a ticket at our billing portal to request a refund.</p>
            </div>
        </div>
    )
}
