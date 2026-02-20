export default function Home() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      textAlign: 'center',
      padding: '20px'
    }}>
      <div>
        <h1 style={{
          fontSize: '48px',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '16px'
        }}>
          💥 KRAKUM
        </h1>
        <p style={{
          color: '#888',
          fontSize: '18px',
          maxWidth: '400px',
          margin: '0 auto'
        }}>
          Sistema de compartilhamento de ofertas<br/>
          do bot mais brabo de afiliados Shopee
        </p>
      </div>
    </div>
  )
}
