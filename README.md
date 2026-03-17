# 📋 Formulário de Registro

Aplicação simples para registrar funcionários (nome, setor, tamanho de camisa) com banco de dados SQLite.

## ⚡ Quick Start

```bash
npm install
npm start
```

Acesse: `http://localhost:3000`

## ✨ O que faz

- Preenchimento de formulário
- Salva os dados em banco SQLite
- Lista registros em tempo real
- Deleta registros quando quiser

## 📁 Arquivos

| Arquivo | O que é |
|---------|---------|
| `server.js` | Backend com Express (APIs) |
| `db.js` | Conexão com SQLite |
| `public/index.html` | Formulário |
| `public/style.css` | Design |
| `public/script.js` | Interação do formulário |
| `dados.db` | Banco de dados (criado automaticamente) |

## 🎯 Campos do Formulário

- **Nome** - Texto livre
- **Setor** - Dropdown (TI, RH, Vendas, Financeiro, etc)
- **Tamanho da Camisa** - Dropdown (PP, P, M, G, GG, XG, XXG)

## ⚙️ Requisitos

- Node.js e npm
