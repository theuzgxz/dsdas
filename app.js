document.addEventListener('DOMContentLoaded', () => {
    // Selectors
    const postagensFeed = document.getElementById('postagens-feed');
    const midiasFeed = document.getElementById('midias-feed');
    const tabPostagens = document.getElementById('tab-postagens');
    const tabMidias = document.getElementById('tab-midias');

    // Tab Switching
    tabPostagens.addEventListener('click', () => {
        tabPostagens.classList.add('active');
        tabMidias.classList.remove('active');
        postagensFeed.style.display = 'block';
        midiasFeed.style.display = 'none';
    });

    tabMidias.addEventListener('click', () => {
        tabMidias.classList.add('active');
        tabPostagens.classList.remove('active');
        midiasFeed.style.display = 'grid';
        postagensFeed.style.display = 'none';
    });

    // Bio Toggle Logic
    const bioToggle = document.getElementById('bio-toggle');
    const profileBio = document.getElementById('profile-bio');
    if (bioToggle && profileBio) {
        bioToggle.addEventListener('click', () => {
            profileBio.classList.toggle('expanded');
            if (profileBio.classList.contains('expanded')) {
                bioToggle.textContent = 'Ler menos';
            } else {
                bioToggle.textContent = 'Ler mais';
            }
        });
    }

    const feedConfig = [
        // FIRST 4: FREE
        { type: 'free', src: 'assets/show_avatar1.jpeg' },
        { type: 'free', src: 'assets/show_avatar2.jpeg' },
        { type: 'free', src: 'assets/show_avatar3.jpeg' },
        { type: 'free', src: 'assets/show_avatar4.jpeg' },
        
        // NEXT 4: LIGHT BLUR
        { type: 'light', src: 'assets/blur_avatar1.jpeg' },
        { type: 'light', src: 'assets/blur_avatar2.jpeg' },
        { type: 'light', src: 'assets/blur_avatar3.jpeg' },
        { type: 'light', src: 'assets/blur_avatar4.jpeg' },
        
        // REMAINING 16: FULLY LOCKED (reusing existing assets)
        { type: 'locked', src: 'assets/blur_avatar1.jpeg' },
        { type: 'locked', src: 'assets/show_avatar2.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar3.jpeg' },
        { type: 'locked', src: 'assets/show_avatar4.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar4.jpeg' },
        { type: 'locked', src: 'assets/show_avatar1.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar2.jpeg' },
        { type: 'locked', src: 'assets/show_avatar3.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar3.jpeg' },
        { type: 'locked', src: 'assets/show_avatar2.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar4.jpeg' },
        { type: 'locked', src: 'assets/show_avatar1.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar2.jpeg' },
        { type: 'locked', src: 'assets/show_avatar4.jpeg' },
        { type: 'locked', src: 'assets/blur_avatar3.jpeg' },
        { type: 'locked', src: 'assets/show_avatar1.jpeg' }
    ];

    // DEBUG INSTRUCTION: Automatically remove extras and keep ONLY ONE block
    postagensFeed.innerHTML = ''; 

    // Generate ONLY ONE large locked preview wrapper for Postagens
    const previewDiv = document.createElement('div');
    previewDiv.className = 'single-locked-preview unlock-trigger';
    previewDiv.innerHTML = `
        <div class="preview-bg"></div>
        <div class="preview-overlay">
            <svg class="preview-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="5" y="11" width="14" height="10" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            <p class="preview-text">Conteúdo exclusivo bloqueado</p>
        </div>
    `;
    postagensFeed.appendChild(previewDiv);

    // Generate 24 dummy posts vertically extending for Mídias Grid
    feedConfig.forEach(item => {
        const fakeLikes = Math.floor(Math.random() * 900) + 10;
        const fakeComments = Math.floor(Math.random() * 50) + 1;
        
        let lockHtml = '';
        let extraClasses = '';
        
        if (item.type === 'free') {
            extraClasses = 'free-content';
        } else if (item.type === 'light') {
            extraClasses = 'light-blur unlock-trigger';
            lockHtml = `
                <svg class="grid-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="5" y="11" width="14" height="10" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>`;
        } else {
            extraClasses = 'unlock-trigger';
            lockHtml = `
                <svg class="grid-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="5" y="11" width="14" height="10" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>`;
        }
        
        const gridItem = document.createElement('div');
        gridItem.className = `grid-item ${extraClasses}`;
        gridItem.innerHTML = `
            <img src="${item.src}" class="grid-bg-img" loading="lazy">
            <div class="grid-overlay">
                ${lockHtml}
                <div class="grid-stats">
                    <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg> ${fakeLikes}
                    </span>
                    <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg> ${fakeComments}
                    </span>
                </div>
            </div>
        `;
        midiasFeed.appendChild(gridItem);
    });

    // Modal Interaction Logic
    const modal = document.getElementById('paywall-modal');
    const closeModalBtn = document.getElementById('close-modal');

    document.body.addEventListener('click', (e) => {
        const trigger = e.target.closest('.unlock-trigger');
        if (trigger) {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Meta Pixel Tracking - ViewContent
            if (typeof fbq === 'function') {
                fbq('track', 'ViewContent');
                console.log('Evento ViewContent disparado');
            } else {
                console.warn('Meta Pixel não carregou a tempo para ViewContent.');
            }
        }
        
        // Redirect for Checkout Buttons
        const checkoutBtn = e.target.closest('.checkout-btn');
        if (checkoutBtn) {
            e.preventDefault();
            
            // Prevent duplicate clicks
            if (checkoutBtn.dataset.isProcessing) return;
            checkoutBtn.dataset.isProcessing = "true";
            
            // Meta Pixel Tracking - InitiateCheckout
            if (typeof fbq === 'function') {
                fbq('track', 'InitiateCheckout');
                console.log('Evento InitiateCheckout disparado');
            } else {
                console.warn('Meta Pixel não carregou a tempo para InitiateCheckout.');
            }
            
            const plan = checkoutBtn.getAttribute('data-plan');
            if (plan) {
                // Alternar visualização para "Gerando pagamento..."
                document.getElementById('modal-initial-view').style.display = 'none';
                document.getElementById('modal-loading-view').style.display = 'flex';

                // Chamada à nova API backend do PIX
                fetch('/api/create-pix', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ plan: plan })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.error) throw new Error(data.error);
                    
                    // Sucesso: esconder loading e preencher Pix view
                    document.getElementById('modal-loading-view').style.display = 'none';
                    document.getElementById('modal-pix-view').style.display = 'flex';
                    
                    document.getElementById('pix-qr-img').src = data.qr_code_base64;
                    document.getElementById('pix-code-input').value = data.pix_code;
                })
                .catch(err => {
                    console.error('Erro PIX:', err);
                    alert(`Falha ao gerar Pix: ${err.message}`);
                    
                    // Reverter visualização
                    document.getElementById('modal-loading-view').style.display = 'none';
                    document.getElementById('modal-initial-view').style.display = 'block';
                    checkoutBtn.removeAttribute('data-is-processing');
                });
            }
        }
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset modal visualizações se fechado durante ou após PIX
        setTimeout(() => {
            const initial = document.getElementById('modal-initial-view');
            const load = document.getElementById('modal-loading-view');
            const pix = document.getElementById('modal-pix-view');
            
            if (initial) initial.style.display = 'block';
            if (load) load.style.display = 'none';
            if (pix) pix.style.display = 'none';

            // Resetar o isProcessing flag de todos botões de checkout
            document.querySelectorAll('.checkout-btn').forEach(btn => btn.removeAttribute('data-is-processing'));
        }, 300);
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- FULLSCREEN IMAGE VIEWER LOGIC ---
    const viewerModal = document.getElementById('image-viewer-modal');
    const viewerImg = document.getElementById('viewer-img');
    const closeViewerBtn = document.getElementById('close-viewer');
    const viewerPrev = document.getElementById('viewer-prev');
    const viewerNext = document.getElementById('viewer-next');
    
    let currentViewerIndex = 0;
    let freeImages = [];

    // Delegate click for free content
    midiasFeed.addEventListener('click', (e) => {
        const gridItem = e.target.closest('.free-content');
        if (gridItem) {
            e.preventDefault();
            // Refresh list of unlocked images dynamically
            freeImages = Array.from(document.querySelectorAll('.free-content .grid-bg-img')).map(img => img.src);
            const clickedImg = gridItem.querySelector('img').src;
            currentViewerIndex = freeImages.indexOf(clickedImg);
            
            if (currentViewerIndex !== -1) {
                openViewer();
            }
        }
    });

    function openViewer() {
        if (freeImages.length === 0) return;
        viewerImg.src = freeImages[currentViewerIndex];
        viewerModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Ensure main page doesn't scroll
    }

    function closeViewer() {
        viewerModal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => { viewerImg.src = ''; }, 250); // clear source after fade-out transition
    }

    function nextImage(e) {
        if (e) e.stopPropagation(); // prevent modal close
        currentViewerIndex = (currentViewerIndex + 1) % freeImages.length;
        viewerImg.src = freeImages[currentViewerIndex];
    }

    function prevImage(e) {
        if (e) e.stopPropagation(); // prevent modal close
        currentViewerIndex = (currentViewerIndex - 1 + freeImages.length) % freeImages.length;
        viewerImg.src = freeImages[currentViewerIndex];
    }

    if (closeViewerBtn) closeViewerBtn.addEventListener('click', closeViewer);
    if (viewerNext) viewerNext.addEventListener('click', nextImage);
    if (viewerPrev) viewerPrev.addEventListener('click', prevImage);

    // Close on background click (clicking anything outside the image and controls)
    if (viewerModal) {
        viewerModal.addEventListener('click', (e) => {
            if (e.target === viewerModal || e.target === viewerImg) {
                // If they click the background OR the image itself (assuming they meant to close)
                closeViewer();
            }
        });
    }

    // Swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    if (viewerModal) {
        viewerModal.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        viewerModal.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            const threshold = 50;
            if (touchEndX < touchStartX - threshold) {
                nextImage();
            } else if (touchEndX > touchStartX + threshold) {
                prevImage();
            }
        }, { passive: true });
    }

    // PIX Copy Logic
    const copyBtn = document.getElementById('pix-copy-btn');
    const copyInput = document.getElementById('pix-code-input');
    
    if (copyBtn && copyInput) {
        copyBtn.addEventListener('click', () => {
            copyInput.select();
            copyInput.setSelectionRange(0, 99999); // Mobile
            navigator.clipboard.writeText(copyInput.value).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'Copiado!';
                copyBtn.style.backgroundColor = '#0f9d58'; // Verde sucesso
                copyBtn.style.color = '#fff';
                
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.style.backgroundColor = '';
                    copyBtn.style.color = '';
                }, 2000);
            });
        });
    }

});
