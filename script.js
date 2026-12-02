// ... existing code ...
function toggleEditMode() {
    if (!isEditMode) {
        const senha = prompt("✝ Digite a senha secreta do dono para ativar o Modo Edição:");
        if (senha === null) return;
        if (senha !== "ilovegamora") {
            showToast("❌ Senha incorreta! Acesso negado.");
            return;
        }
    }

    isEditMode = !isEditMode;
    const btnText = document.getElementById('edit-btn-text');
    if (isEditMode) {
        document.body.classList.add('editing-active');
        if (btnText) btnText.textContent = "Modo Edição: ON";
        editableIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.setAttribute('contenteditable', 'true');
        });
        showToast("Modo Edição ativado, Dono ✝");
    } else {
        document.body.classList.remove('editing-active');
        if (btnText) btnText.textContent = "Modo Edição: OFF";
        const savedContent = {};
        editableIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.setAttribute('contenteditable', 'false');
                savedContent[id] = el.innerHTML;
            }
        });
        localStorage.setItem('vkei_custom_content', JSON.stringify(savedContent));
        showToast("Alterações salvas permanentemente no navegador! ✝");
    }
}

function resetAllData() {
    const senha = prompt("Digite a senha para resetar tudo:");
    if (senha !== "ilovegamora") {
        showToast("Senha incorreta.");
        return;
    }
    localStorage.clear();
    location.reload();
}
// ... existing code ...
```eof
