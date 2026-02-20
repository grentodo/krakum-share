# KRAKUM Share System

Sistema de compartilhamento de ofertas para o KRAKUM Bot.

## Deploy na Vercel

### 1. Instalar Vercel CLI (opcional, pode fazer pelo site)
```bash
npm i -g vercel
```

### 2. Deploy via GitHub (RECOMENDADO)

1. Crie um repositório no GitHub
2. Faça push deste código:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/SEU_USER/krakum-share.git
   git push -u origin main
   ```

3. Acesse https://vercel.com
4. Clique em "Import Project"
5. Conecte seu GitHub
6. Selecione o repositório `krakum-share`
7. Clique em "Deploy"

### 3. Configurar Vercel KV (Banco de dados)

1. No dashboard do projeto na Vercel
2. Vá em "Storage" → "Create Database"
3. Escolha "KV" (Redis)
4. Dê um nome (ex: `krakum-share-kv`)
5. Conecte ao projeto

Pronto! A URL do seu projeto será algo como:
`https://krakum-share.vercel.app`

## Como usar no bot

```python
import requests

def create_share_link(image_url, text):
    response = requests.post(
        "https://SEU-PROJETO.vercel.app/api/share",
        json={
            "image_url": image_url,
            "text": text
        }
    )
    data = response.json()
    return data["share_url"]

# Exemplo
share_url = create_share_link(
    "https://cf.shopee.com.br/file/123.jpg",
    "🔥 Produto incrível\n✅ R$ 39,90"
)
print(share_url)
# https://krakum-share.vercel.app/s/ABC12345
```

## Estrutura

- `/api/share` - Cria link de compartilhamento
- `/s/[id]` - Página de compartilhamento
- Dados salvos no Vercel KV (expira em 7 dias)
