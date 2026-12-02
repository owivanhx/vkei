// Lista de IDs que podem ser editados no modo de edição
const editableIds = [
    'top-marquee', 'window-title', 'site-title', 'site-subtitle',
    'track-title', 'track-artist',
    'profile-name', 'profile-pronouns', 'status-sign', 'status-subgenre',
    'status-mood', 'profile-bio',
    'socials-intro', 'social-spotify', 'social-insta', 'social-discord',
    'footer-made-by'
];

const defaultDiary = [
    {
        id: 1,
        date: "02/12/2026 • 02:44 AM",
        mood: "🥀 Melancólico",
        text: "Passei a madrugada reorganizando meu santuário pessoal."
    }
];

const defaultGuestbook = [
    {
        id: 101,
        name: "Mana_Sama_Fan99",
        icon: "🥀",
        date: "02/12/2026",
        msg: "Que layout maravilhoso!! A estética Visual Kei ficou perfeita ✝"
    }
];

const defaultPosters = {
    jogos: [
        { title: "Castlevania: SotN", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" },
        { title: "Bloodborne", img: "https://images.unsplash.com/photo-1612287233002-b1d3ba70c55f?auto=format&fit=crop&w=400&q=80" },
        { title: "Final Fantasy VIII", img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80" },
        { title: "Silent Hill 2", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" }
    ],
    animes: [
        { title: "Nana", img: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&q=80" },
        { title: "Vampire Hunter D", img: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&q=80" },
        { title: "Rozen Maiden", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
        { title: "Angel Sanctuary", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" }
    ],
    series: [
        { title: "Twin Peaks", img: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=400&q=80" },
        { title: "Penny Dreadful", img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=400&q=80" },
        { title: "The X-Files", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" },
        { title: "Interview with Vampire", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" }
    ],
    mangas: [
        { title: "Paradise Kiss", img: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&q=80" },
        { title: "Berserk", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
        { title: "Junji Ito Collection", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
        { title: "Uzumaki", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" }
    ],
    filmes: [
        { title: "Dracula de Bram Stoker", img: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80" },
        { title: "The Crow", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
        { title: "Interview with Vampire", img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=400&q=80" },
        { title: "Edward Scissorhands", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" }
    ],
    musicas: [
        { title: "Malice Mizer - Merveilles", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" },
        { title: "Buck-Tick", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80" },
        { title: "Dir en Grey", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80" },
        { title: "Versailles", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" }
    ],
    manhwas: [
        { title: "The Remarried Empress", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
        { title: "Solo Leveling", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" },
        { title: "Omniscient Reader", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" },
        { title: "Villains Are Destined", img: "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?auto=format&fit=crop&w=400&q=80" }
    ],
    doramas: [
        { title: "Hotel Del Luna", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80" },
        { title: "The King", img: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=400&q=80" },
        { title: "Goblin", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
        { title: "Flower of Evil", img: "https://images.unsplash.com/photo-1514539079130-25950c84af65?auto=format&fit=crop&w=400&q=80" }
    ],
    kpop: [
        { title: "Dreamcatcher", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80" },
        { title: "VIXX", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" },
        { title: "Sunmi", img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" },
        { title: "Taemin", img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80" }
    ],
    desenhos: [
        { title: "Over Garden Wall", img: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=400&q=80" },
        { title: "Batman: TAS", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80" },
        { title: "Corpse Bride", img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80" },
        { title: "The Grim Adventures", img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80" }
    ]
};

let activeCategory = 'jogos';
let isEditMode = false;
let currentImageTarget = 'avatar';

function getStoredPosters() {
    const saved = localStorage.getItem('vkei_posters');
    return saved ? JSON.parse(saved) : defaultPosters;
}

function openCategoryPosters(category) {
    activeCategory = category;
    const allPosters = getStoredPosters();
    const categoryData = allPosters[category] || [];
    
    const titleEl = document.getElementById('posters-category-title');
    if (titleEl) titleEl.textContent = `✝ POSTERS: ${category.toUpperCase()} ✝`;
    
    const grid = document.getElementById('posters-grid');
    if (!grid) return;

    grid.innerHTML = categoryData.map((item, index) => `
        <div class="bg-black/90 border-2 border-[var(--border-metallic)] rounded-lg p-2.5 shadow-md flex flex-col items-center group relative">
            <div class="relative w-full h-40 sm:h-48 overflow-hidden rounded border border-zinc-700 mb-2">
                <img src="${item.img}" onerror="this.src='https://placehold.co/300x400/000000/ffffff?text=${encodeURIComponent(item.title)}'" alt="${item.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
            </div>
            <span class="font-typewriter text-xs text-center font-bold text-[var(--text-main)] truncate w-full">${escapeHtml(item.title)}</span>
            <button onclick="deletePoster('${category}', ${index})" class="absolute top-1 right-1 bg-red-950 border border-red-500 text-red-200 text-xs w-5 h-5 rounded-full hidden group-hover:flex items-center justify-center" title="Remover">×</button>
        </div>
    `).join('');
}

function addCustomPosterPrompt() {
    if (!isEditMode) {
        showToast("⚠️ Ative o Modo Edição (com a senha do dono) para adicionar posters!");
        return;
    }
    document.getElementById('new-poster-title').value = '';
    document.getElementById('new-poster-url').value = '';
    document.getElementById('poster-modal').classList.remove('hidden');
}

function closePosterModal() {
    document.getElementById('poster-modal').classList.add('hidden');
}

function saveNewPoster() {
    const title = document.getElementById('new-poster-title').value.trim();
    const url = document.getElementById('new-poster-url').value.trim();
    if (!title || !url) return;

    const allPosters = getStoredPosters();
    if (!allPosters[activeCategory]) {
        allPosters[activeCategory] = [];
    }
    allPosters[activeCategory].unshift({ title: title, img: url });
    localStorage.setItem('vkei_posters', JSON.stringify(allPosters));
    
    closePosterModal();
    openCategoryPosters(activeCategory);
    showToast("Novo poster adicionado e salvo permanentemente! 🥀");
}

function deletePoster(category, index) {
    if (!isEditMode) {
        showToast("⚠️ Ative o Modo Edição primeiro!");
        return;
    }
    const allPosters = getStoredPosters();
    if (allPosters[category]) {
        allPosters[category].splice(index, 1);
        localStorage.setItem('vkei_posters', JSON.stringify(allPosters));
        openCategoryPosters(category);
        showToast("Poster removido.");
    }
}

function switchPortalTab(tabName) {
    document.querySelectorAll('.portal-tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.portal-tab-btn').forEach(btn => btn.classList.remove('active-tab'));

    const targetContent = document.getElementById('portal-tab-' + tabName);
    const targetBtn = document.getElementById('tab-btn-' + tabName);

    if (targetContent) targetContent.classList.remove('hidden');
    if (targetBtn) targetBtn.classList.add('active-tab');
}

function showToast(msg) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
    }, 3200);
}

function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('vkei_theme', themeName);
    showToast("Estética alterada!");
}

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
        showToast("Todas as alterações foram salvas permanentemente no navegador! ✝");
    }
}

function changeAvatarPrompt() {
    if (!isEditMode) {
        showToast("⚠️ Ative o Modo Edição primeiro!");
        return;
    }
    currentImageTarget = 'avatar';
    document.getElementById('image-modal-title').textContent = '✝ ALTERAR RETRATO ✝';
    document.getElementById('avatar-url-input').value = document.getElementById('profile-avatar').src;
    document.getElementById('avatar-modal').classList.remove('hidden');
}

function changeAlbumCoverPrompt() {
    if (!isEditMode) {
        showToast("⚠️ Ative o Modo Edição primeiro!");
        return;
    }
    currentImageTarget = 'album';
    document.getElementById('image-modal-title').textContent = '🥀 ALTERAR CAPA DO ÁLBUM 🥀';
    document.getElementById('avatar-url-input').value = document.getElementById('spotify-album-cover').src;
    document.getElementById('avatar-modal').classList.remove('hidden');
}

function closeAvatarModal() {
    document.getElementById('avatar-modal').classList.add('hidden');
}

function saveAvatarUrl() {
    const url = document.getElementById('avatar-url-input').value.trim();
    if (url) {
        if (currentImageTarget === 'album') {
            document.getElementById('spotify-album-cover').src = url;
            localStorage.setItem('vkei_album_cover', url);
            showToast("Capa atualizada e salva!");
        } else {
            document.getElementById('profile-avatar').src = url;
            localStorage.setItem('vkei_avatar', url);
            showToast("Retrato atualizado e salvo!");
        }
    }
    closeAvatarModal();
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

function loadSavedData() {
    const savedTheme = localStorage.getItem('vkei_theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

    const savedAvatar = localStorage.getItem('vkei_avatar');
    if (savedAvatar) document.getElementById('profile-avatar').src = savedAvatar;

    const savedAlbum = localStorage.getItem('vkei_album_cover');
    if (savedAlbum) document.getElementById('spotify-album-cover').src = savedAlbum;

    const savedContent = localStorage.getItem('vkei_custom_content');
    if (savedContent) {
        try {
            const parsed = JSON.parse(savedContent);
            Object.keys(parsed).forEach(id => {
                const el = document.getElementById(id);
                if (el) el.innerHTML = parsed[id];
            });
        } catch (e) {
            console.error(e);
        }
    }

    let visits = parseInt(localStorage.getItem('vkei_visits') || '6669', 10);
    visits++;
    localStorage.setItem('vkei_visits', visits);
    const counterEl = document.getElementById('visitor-counter');
    if (counterEl) counterEl.textContent = String(visits).padStart(6, '0');

    renderDiary();
    renderGuestbook();
    openCategoryPosters('jogos');
    updateTrackDisplay();
}

function getDiaryEntries() {
    const saved = localStorage.getItem('vkei_diary');
    return saved ? JSON.parse(saved) : defaultDiary;
}

function renderDiary() {
    const entries = getDiaryEntries();
    const listEl = document.getElementById('diary-entries-list');
    if (!listEl) return;
    listEl.innerHTML = entries.map(entry => `
        <div class="bg-black/80 border border-[var(--border-ornate)] p-2.5 rounded relative group">
            <div class="flex justify-between items-center text-[11px] text-[var(--accent-bright)] border-b border-zinc-800 pb-1 mb-1">
                <span>${entry.date}</span><span>${entry.mood}</span>
            </div>
            <p class="text-[var(--text-main)] leading-relaxed">${escapeHtml(entry.text)}</p>
        </div>
    `).join('');
}

function addDiaryEntry(e) {
    e.preventDefault();
    if (!isEditMode) {
        showToast("⚠️ Apenas o dono pode escrever no diário.");
        return;
    }
    const mood = document.getElementById('diary-mood-input').value.trim();
    const text = document.getElementById('diary-text-input').value.trim();
    if (!mood || !text) return;

    const now = new Date();
    const dateStr = now.toLocaleDateString('pt-BR') + ' • ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const entries = getDiaryEntries();
    entries.unshift({ id: Date.now(), date: dateStr, mood, text });
    localStorage.setItem('vkei_diary', JSON.stringify(entries));
    document.getElementById('diary-mood-input').value = '';
    document.getElementById('diary-text-input').value = '';
    renderDiary();
    showToast("Página selada no diário!");
}

function getGuestbookMessages() {
    const saved = localStorage.getItem('vkei_guestbook');
    return saved ? JSON.parse(saved) : defaultGuestbook;
}

function renderGuestbook() {
    const msgs = getGuestbookMessages();
    const listEl = document.getElementById('guestbook-list');
    if (!listEl) return;
    listEl.innerHTML = msgs.map(item => `
        <div class="bg-black/80 border border-dashed border-[var(--border-metallic)] p-2.5 rounded">
            <div class="flex justify-between items-center text-[11px] mb-1">
                <span class="font-bold text-[var(--accent-bright)]">${item.icon} ${escapeHtml(item.name)}</span>
                <span class="text-zinc-500">${item.date}</span>
            </div>
            <p class="text-[var(--text-muted)]">${escapeHtml(item.msg)}</p>
        </div>
    `).join('');
}

function addGuestbookMessage(e) {
    e.preventDefault();
    const name = document.getElementById('guest-name').value.trim();
    const icon = document.getElementById('guest-icon').value;
    const msg = document.getElementById('guest-msg').value.trim();
    if (!name || !msg) return;

    const msgs = getGuestbookMessages();
    msgs.unshift({ id: Date.now(), name, icon, date: new Date().toLocaleDateString('pt-BR'), msg });
    localStorage.setItem('vkei_guestbook', JSON.stringify(msgs));
    document.getElementById('guest-name').value = '';
    document.getElementById('guest-msg').value = '';
    renderGuestbook();
    showToast("Assinatura registrada!");
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

const defaultPlaylist = [
    {
        title: "01. Au Revoir ~Larmes de Rose~",
        artist: "Malice Mizer • Merveilles",
        src: ""
    },
    {
        title: "02. Dress (Bloody Trinity Mix)",
        artist: "Buck-Tick • Darker Than Darkness",
        src: ""
    }
];

function getStoredPlaylist() {
    const saved = localStorage.getItem('vkei_mp3_playlist');
    return saved ? JSON.parse(saved) : defaultPlaylist;
}

let playlist = getStoredPlaylist();
let currentTrackIdx = 0;
let isPlaying = false;
let audioElement = null;
let synth = null;
let loopSeq = null;
let eqInterval = null;

function updateTrackDisplay() {
    const track = playlist[currentTrackIdx];
    if (!track) return;
    document.getElementById('track-title').textContent = track.title;
    document.getElementById('track-artist').textContent = track.artist || "Áudio MP3";
}

function togglePlayMusic() {
    if (isPlaying) {
        stopMusic();
        return;
    }
    
    const track = playlist[currentTrackIdx];
    if (!track) return;

    if (!audioElement) {
        audioElement = new Audio();
        audioElement.addEventListener('ended', nextTrack);
    }

    if (track.src) {
        audioElement.src = track.src;
        audioElement.play().then(() => {
            isPlaying = true;
            updatePlayUI();
        }).catch(err => {
            console.error(err);
            startSynthFallback();
        });
    } else {
        startSynthFallback();
    }
}

function updatePlayUI() {
    document.getElementById('player-status').textContent = "PLAYING ▶";
    document.getElementById('play-pause-btn').innerHTML = '<i class="fa-solid fa-pause"></i> PAUSE';
    document.getElementById('spotify-album-cover').classList.add('spinning-disc', 'rounded-full');
    startVisualizer();
}

function startSynthFallback() {
    try {
        Tone.start();
        if (!synth) {
            synth = new Tone.PolySynth(Tone.Synth, {
                oscillator: { type: "sawtooth" },
                envelope: { attack: 0.03, decay: 0.3, sustain: 0.2, release: 0.8 }
            }).toDestination();
            synth.volume.value = -12;
        }
        if (loopSeq) loopSeq.dispose();
        Tone.Transport.bpm.value = 115;
        let step = 0;
        const notes = ["D4", "F4", "A4", "D5", "C#5", "A4", "F4", "E4"];
        loopSeq = new Tone.Loop(time => {
            synth.triggerAttackRelease(notes[step % notes.length], "8n", time);
            step++;
        }, "8n").start(0);

        Tone.Transport.start();
        isPlaying = true;
        updatePlayUI();
    } catch (err) {
        console.error(err);
    }
}

function stopMusic() {
    if (audioElement) audioElement.pause();
    if (Tone.Transport.state === "started") Tone.Transport.stop();
    isPlaying = false;
    document.getElementById('player-status').textContent = "STOPPED ■";
    document.getElementById('play-pause-btn').innerHTML = '<i class="fa-solid fa-play"></i> PLAY';
    document.getElementById('spotify-album-cover').classList.remove('spinning-disc', 'rounded-full');
    stopVisualizer();
}

function nextTrack() {
    stopMusic();
    currentTrackIdx = (currentTrackIdx + 1) % playlist.length;
    updateTrackDisplay();
    togglePlayMusic();
}

function prevTrack() {
    stopMusic();
    currentTrackIdx = (currentTrackIdx - 1 + playlist.length) % playlist.length;
    updateTrackDisplay();
    togglePlayMusic();
}

function startVisualizer() {
    clearInterval(eqInterval);
    const bars = document.querySelectorAll('.eq-bar');
    eqInterval = setInterval(() => {
        bars.forEach(bar => bar.style.height = (Math.floor(Math.random() * 14) + 3) + 'px');
    }, 120);
}

function stopVisualizer() {
    clearInterval(eqInterval);
    document.querySelectorAll('.eq-bar').forEach(bar => bar.style.height = '4px');
}

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particlesEnabled = true;
let sparklesEnabled = true;
let petals = [];
let sparkles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 28; i++) {
    petals.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 6 + 4,
        speedY: Math.random() * 1.1 + 0.4,
        speedX: Math.random() * 0.8 - 0.4,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.04
    });
}

function addSparkle(x, y) {
    if (!sparklesEnabled) return;
    for (let i = 0; i < 2; i++) {
        sparkles.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            size: Math.random() * 4 + 2,
            alpha: 1,
            vy: Math.random() * 1 + 0.3
        });
    }
}

window.addEventListener('mousemove', e => addSparkle(e.clientX, e.clientY));
window.addEventListener('touchmove', e => {
    if (e.touches.length > 0) addSparkle(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });

function toggleParticles() {
    particlesEnabled = !particlesEnabled;
    document.getElementById('toggle-particles-btn').textContent = particlesEnabled ? "🥀 Pétalas: ON" : "🥀 Pétalas: OFF";
}

function toggleSparkles() {
    sparklesEnabled = !sparklesEnabled;
    document.getElementById('toggle-sparkle-btn').textContent = sparklesEnabled ? "✨ Rastro: ON" : "✨ Rastro: OFF";
}

function animateEffects() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-bright').trim() || '#ef4444';

    if (particlesEnabled) {
        petals.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX + Math.sin(p.angle) * 0.4;
            p.angle += p.spin;
            if (p.y > canvas.height + 15) { p.y = -15; p.x = Math.random() * canvas.width; }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.fillStyle = accentColor;
            ctx.globalAlpha = 0.55;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.y += s.vy;
        s.alpha -= 0.03;
        if (s.alpha <= 0) { sparkles.splice(i, 1); continue; }

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 8;
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.3, -s.size * 0.3);
        ctx.lineTo(s.size, 0);
        ctx.lineTo(s.size * 0.3, s.size * 0.3);
        ctx.lineTo(0, s.size);
        ctx.lineTo(-s.size * 0.3, s.size * 0.3);
        ctx.lineTo(-s.size, 0);
        ctx.lineTo(-s.size * 0.3, -s.size * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    requestAnimationFrame(animateEffects);
}

window.onload = function() {
    loadSavedData();
    animateEffects();
};
