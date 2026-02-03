document.addEventListener('DOMContentLoaded', () => {
    // Mapeamento dos IDs dos checkboxes
    const settings = ['blockShorts', 'blockRecs', 'blockComments'];

    // 1. Carregar configurações salvas
    if (typeof chrome !== 'undefined' && chrome.storage) {
        chrome.storage.local.get(settings, (result) => {
            settings.forEach(id => {
                const checkbox = document.getElementById(id);
                // Se não existir valor salvo (undefined), padrão é TRUE (ativado)
                checkbox.checked = result[id] !== false;
            });
        });
    }

    // 2. Adicionar eventos de clique para salvar automaticamente
    settings.forEach(id => {
        const checkbox = document.getElementById(id);
        checkbox.addEventListener('change', () => {
            const newState = checkbox.checked;
            
            // Salva no storage do Chrome
            if (typeof chrome !== 'undefined' && chrome.storage) {
                chrome.storage.local.set({ [id]: newState });
            }
        });
    });
});