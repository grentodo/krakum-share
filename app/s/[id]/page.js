import { kv } from '@vercel/kv'
import { notFound } from 'next/navigation'
import ShareButton from './ShareButton'

async function getShareData(id) {
  const data = await kv.get(`share:${id}`)
  return data
}

export default async function SharePage({ params }) {
  const data = await getShareData(params.id)
  
  if (!data) {
    notFound()
  }
  
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
      color: 'white',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        paddingTop: '40px'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px'
          }}>
            💥 KRAKUM
          </h1>
          <p style={{
            color: '#888',
            fontSize: '14px'
          }}>
            Oferta encontrada!
          </p>
        </div>
        
        <div style={{
          background: '#1a1a1a',
          borderRadius: '16px',
          overflow: 'hidden',
          border: '1px solid #333',
          marginBottom: '24px'
        }}>
          {data.image_url && (
            <img 
              src={data.image_url}
              alt="Produto"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          )}
          
          <div style={{
            padding: '20px',
            whiteSpace: 'pre-wrap',
            lineHeight: '1.6'
          }}>
            {data.text}
          </div>
        </div>
        
        <ShareButton text={data.text} imageUrl={data.image_url} />
        
        <p style={{
          textAlign: 'center',
          color: '#666',
          fontSize: '12px',
          marginTop: '20px'
        }}>
          Link expira em 7 dias
        </p>
      </div>
    </div>
  )
}
