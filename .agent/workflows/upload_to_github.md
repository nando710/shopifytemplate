---
description: Como subir o projeto para o GitHub
---

Este guia explica como inicializar um repositório Git, fazer o commit das suas alterações e enviar o projeto para o GitHub.

### 1. Inicializar e Commitar (Localmente)

Primeiro, vamos garantir que o Git está configurado e salvar o estado atual do projeto.

```bash
# Inicializa o repositório (se ainda não tiver feito)
git init

# Adiciona todos os arquivos ao controle de versão
git add .

# Cria o primeiro commit
git commit -m "Initial commit: Hype Streetwear Shop"
```

### 2. Criar Repositório no GitHub

1. Acesse https://github.com/new
2. Digite o nome do repositório (ex: `hype-streetwear`)
3. Escolha "Public" ou "Private"
4. **Não** marque a opção "Initialize with README" (pois já temos o projeto local)
5. Clique em "Create repository"

### 3. Conectar e Enviar (Push)

Copie o link do repositório criado (ex: `https://github.com/seu-usuario/hype-streetwear.git`) e execute os comandos abaixo, substituindo `URL_DO_REPO` pelo seu link:

```bash
# Renomeia a branch principal para 'main' (padrão atual)
git branch -M main

# Adiciona o endereço do GitHub como origem remota
# Substitua URL_DO_REPO pelo link que você copiou
git remote add origin URL_DO_REPO

# Envia os arquivos para o GitHub
git push -u origin main
```

---
**Observação:** Se você já tiver um repositório configurado e só quiser atualizar:

```bash
git add .
git commit -m "Atualizando página de produto"
git push
```
