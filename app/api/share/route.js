import { kv } from '@vercel/kv'
import { nanoid } from 'nanoid'

export async function POST(request) {
  try {
    const { image_url, text } = await request.json()
    
    if (!text) {
      return Response.json({ error: 'Text is required' }, { status: 400 })
    }
    
    // Gera ID único curto
    const id = nanoid(8)
    
    // Salva no KV (expira em 7 dias)
    await kv.set(`share:${id}`, {
      image_url,
      text,
      created_at: Date.now()
    }, { ex: 604800 }) // 7 dias em segundos
    
    // URL base (Vercel preenche automaticamente)
    const baseUrl = process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:3000'
    
    return Response.json({
      success: true,
      id,
      share_url: `${baseUrl}/s/${id}`
    })
    
  } catch (error) {
    console.error('Share API error:', error)
    return Response.json({ error: 'Internal error' }, { status: 500 })
  }
}
