// Sistema Completo
document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq__item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Fecha todos os outros itens
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Se não estava ativo, ativa o item atual
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Sistema de Trailers Interativos
    const trailerSystem = {
        currentVideo: null,
        isPlaying: false,
        
        init() {
            this.setupTrailerSelector();
            this.setupVideoPlayer();
            this.loadInitialTrailer();
        },
        
        setupTrailerSelector() {
            const trailerItems = document.querySelectorAll('.trailer__selector-item');
            
            trailerItems.forEach(item => {
                item.addEventListener('click', () => {
                    // Remove classe active de todos os itens
                    trailerItems.forEach(i => i.classList.remove('active'));
                    
                    // Adiciona classe active ao item clicado
                    item.classList.add('active');
                    
                    // Carrega o trailer selecionado
                    const videoUrl = item.getAttribute('data-video');
                    const trailerName = item.getAttribute('data-trailer');
                    this.loadTrailer(videoUrl, trailerName);
                });
            });
        },
        
        setupVideoPlayer() {
            this.videoContainer = document.getElementById('mainTrailer');
            
            this.videoContainer.addEventListener('click', () => {
                if (this.currentVideo && !this.isPlaying) {
                    this.playVideo();
                }
            });
        },
        
        loadInitialTrailer() {
            const initialItem = document.querySelector('.trailer__selector-item.active');
            if (initialItem) {
                const videoUrl = initialItem.getAttribute('data-video');
                const trailerName = initialItem.getAttribute('data-trailer');
                this.loadTrailer(videoUrl, trailerName, false);
            }
        },
        
        loadTrailer(videoUrl, trailerName, autoplay = false) {
            // Remove vídeo anterior se existir
            if (this.currentVideo) {
                this.currentVideo.remove();
                this.currentVideo = null;
                this.isPlaying = false;
            }
            
            // Cria o iframe do YouTube
            this.currentVideo = document.createElement('iframe');
            let src = `${videoUrl}?rel=0&modestbranding=1&showinfo=0`;
            if (autoplay) {
                src += '&autoplay=1';
            }
            
            this.currentVideo.src = src;
            this.currentVideo.frameBorder = '0';
            this.currentVideo.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            this.currentVideo.allowFullscreen = true;
            this.currentVideo.style.width = '100%';
            this.currentVideo.style.height = '100%';
            this.currentVideo.style.borderRadius = '8px';
            
            // Adiciona ao container
            this.videoContainer.classList.add('video-loaded');
            this.videoContainer.innerHTML = '';
            this.videoContainer.appendChild(this.currentVideo);
            
            if (autoplay) {
                this.isPlaying = true;
            }
        },
        
        playVideo() {
            if (!this.currentVideo) return;
            
            const currentSrc = this.currentVideo.src;
            this.currentVideo.src = currentSrc.replace('&autoplay=0', '') + '&autoplay=1';
            this.isPlaying = true;
        }
    };
    
    // Inicializa o sistema de trailers
    trailerSystem.init();
    
    // Smooth scrolling
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Back to top functionality - CORRIGIDO
    const backToTopBtn = document.getElementById('backToTop');
    
    function toggleBackToTop() {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
    
    if (backToTopBtn) {
        window.addEventListener('scroll', toggleBackToTop);
        
        backToTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Inicializa o estado
        toggleBackToTop();
    }
    
    // Header scroll effect
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    });
    
    // Adiciona cursor pointer
    const interactiveElements = document.querySelectorAll(
        'a, button, .trailer__selector-item, .faq__question, .assistir__platform, .trailer__video-placeholder'
    );
    
    interactiveElements.forEach(element => {
        element.style.cursor = 'pointer';
    });
});