// content.js - Versão Instantânea

// Configuração padrão
const config = {
    blockShorts: true,
    blockRecs: true,
    blockComments: true
};

// Regras CSS para cada bloqueio
const STYLES = {
    blockShorts: `
        ytd-guide-entry-renderer a[title="Shorts"],
        ytd-mini-guide-entry-renderer[aria-label="Shorts"],
        ytd-rich-shelf-renderer[is-shorts], 
        ytd-reel-shelf-renderer,
        ytm-pivot-bar-item-renderer[tab-content-id="shorts"],
        a[href^="/shorts"] { display: none !important; }
    `,
    blockRecs: `
        #secondary, 
        ytd-watch-next-secondary-results-renderer { display: none !important; }
    `,
    blockComments: `
        #comments, 
        ytd-comments { display: none !important; }
    `
};

// Cria o elemento <style> apenas uma vez e guarda a referência
const styleSheet = document.createElement('style');
styleSheet.id = 'focustube-styles';
document.head.appendChild(styleSheet);

// Função que atualiza o CSS da página em tempo real
function applyBlockers() {
    let cssRules = '';
    
    // Constrói a string de CSS baseada no que está ativado
    if (config.blockShorts) cssRules += STYLES.blockShorts;
    if (config.blockRecs) cssRules += STYLES.blockRecs;
    if (config.blockComments) cssRules += STYLES.blockComments;

    // A MÁGICA: Atualiza o texto do style tag. 
    // O navegador aplica ou remove isso instantaneamente.
    styleSheet.textContent = cssRules;

    // Se Shorts estiver ativado e o usuário estiver numa URL de Shorts, expulsa ele
    if (config.blockShorts && window.location.pathname.startsWith('/shorts/')) {
        window.location.href = 'https://www.youtube.com/';
    }
}

// 1. Inicialização: Lê o que está salvo ao carregar a página
if (typeof chrome !== 'undefined' && chrome.storage) {
    chrome.storage.local.get(['blockShorts', 'blockRecs', 'blockComments'], (res) => {
        // Atualiza a config local
        if (res.blockShorts !== undefined) config.blockShorts = res.blockShorts;
        if (res.blockRecs !== undefined) config.blockRecs = res.blockRecs;
        if (res.blockComments !== undefined) config.blockComments = res.blockComments;
        
        applyBlockers();
    });

    // 2. Ouve mudanças vindas do Popup (Sem precisar de F5)
    chrome.storage.onChanged.addListener((changes, namespace) => {
        if (namespace === 'local') {
            // Atualiza nossa config interna com os novos valores
            for (let key in changes) {
                if (config.hasOwnProperty(key)) {
                    config[key] = changes[key].newValue;
                }
            }
            // Reaplica as regras imediatamente
            applyBlockers();
        }
    });
}

// Observador de URL (Para garantir que funcione ao navegar entre vídeos sem recarregar)
let lastUrl = location.href; 
new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
        lastUrl = url;
        applyBlockers();
    }
}).observe(document, {subtree: true, childList: true});