# FocusTube 🛡️

> Recupere seu foco bloqueando Shorts, Recomendações e Comentários no YouTube.


## 💡 Sobre o Projeto
O FocusTube é uma extensão para Google Chrome desenvolvida para aumentar a produtividade. Percebi que eu perdia muito tempo com o "scroll infinito" dos Shorts, então criei uma solução que remove as distrações, mantendo a utilidade do player de vídeo.

## ✨ Funcionalidades
- **Bloqueio de Shorts:** Remove a aba, o carrossel na home e redireciona caso tente acessar a URL direta.
- **Modo Foco:** Oculta barra lateral de recomendações e seção de comentários.
- **Interface Clean:** Design moderno (Dark Mode) usando CSS variáveis e fonte Poppins.
- **Zero Frameworks:** Desenvolvido em **Vanilla JavaScript** (JS Puro) para máxima performance e leveza (<50kb), sem overhead de React/Vite.
- **Persistência de Dados:** Salva as preferências do usuário via Chrome Storage API.
- **CSS Injection:** Uso de injeção dinâmica de estilos para bloqueio instantâneo sem recarregar a página.

## 🛠️ Tecnologias
- HTML5 & CSS3 (Grid/Flexbox)
- JavaScript (ES6+)
- Chrome Extension API (Manifest V3)

## 🚀 Como rodar localmente
1. Clone este repositório.
2. Abra o Chrome e vá em `chrome://extensions`.
3. Ative o "Modo do desenvolvedor".
4. Clique em "Carregar sem compactação" e selecione a pasta do projeto.

## 📄 Licença
Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.

---
Feito com ☕ por Rafael Cortes Soares 
