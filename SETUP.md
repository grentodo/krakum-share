# SETUP RÁPIDO - KRAKUM Share

## ❌ Problema que você teve:

O erro `Couldn't find any 'pages' or 'app' directory` significa que a estrutura de pastas não subiu corretamente pro GitHub.

## ✅ Solução (2 opções):

---

### OPÇÃO 1 - Deletar tudo e refazer (MAIS FÁCIL)

1. **Delete o repositório atual:**
   - Vá em https://github.com/grentodo/krakum-share/settings
   - Role até o final
   - Clique em "Delete this repository"
   - Digite o nome do repositório pra confirmar

2. **Crie um repositório NOVO:**
   - https://github.com/new
   - Nome: `krakum-share`
   - Public
   - ✅ Marque "Add a README file" (IMPORTANTE!)
   - Clique em "Create repository"

3. **Agora faça upload PELA WEB:**
   - No repositório criado, clique em "Add file" → "Upload files"
   - **EXTRAIA o krakum-share.zip numa pasta**
   - **Arraste a PASTA INTEIRA** (não os arquivos soltos!)
   - Ou arraste os arquivos mantendo a estrutura:
     ```
     app/
       layout.js
       page.js
       api/
         share/
           route.js
       s/
         [id]/
           page.js
           ShareButton.js
     package.json
     vercel.json
     README.md
     .gitignore
     next.config.js
     ```
   - Commit: "Upload complete project"
   - Clique em "Commit changes"

4. **Conecte na Vercel de novo:**
   - https://vercel.com/new
   - Import o repositório
   - Deploy

---

### OPÇÃO 2 - Corrigir o atual (se souber usar Git no terminal)

```bash
# Clone o repositório
git clone https://github.com/grentodo/krakum-share.git
cd krakum-share

# Extraia o krakum-share.zip aqui
unzip krakum-share.zip
mv krakum-share/* .
rm -rf krakum-share

# Commit
git add .
git commit -m "Fix: add app directory structure"
git push origin main
```

Depois vá na Vercel e clique em "Redeploy"

---

### ⚡ OPÇÃO 3 - Use o template pronto (MAIS RÁPIDO)

Vou te dar um link direto pra clonar um template que já funciona:

1. Acesse: https://vercel.com/new/clone?repository-url=https://github.com/vercel/next.js/tree/canary/examples/hello-world

2. Depois que clonar, você só precisa:
   - Substituir os arquivos pelos do krakum-share
   - Fazer commit
   - Vercel faz deploy automático

---

## 🎯 Qual opção você prefere?

Me fala e eu te ajudo com os próximos passos!
