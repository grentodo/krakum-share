'use client'

export default function ShareButton({ text, imageUrl }) {
  const handleShare = async () => {
    // Tenta usar Web Share API (nativo do celular)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Oferta KRAKUM',
          text: text,
        })
      } catch (err) {
        // Usuário cancelou ou erro
        console.log('Share cancelled:', err)
      }
    } else {
      // Fallback: abre WhatsApp Web com texto
      const whatsappText = encodeURIComponent(text)
      window.open(`https://wa.me/?text=${whatsappText}`, '_blank')
    }
  }
  
  return (
    <button
      onClick={handleShare}
      style={{
        width: '100%',
        padding: '16px',
        background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '18px',
        fontWeight: '600',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        boxShadow: '0 4px 12px rgba(37, 211, 102, 0.3)'
      }}
    >
      <span style={{ fontSize: '24px' }}>📲</span>
      Compartilhar no WhatsApp
    </button>
  )
}
