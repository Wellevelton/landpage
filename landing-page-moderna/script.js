/* ========================================
   LANDING PAGE WELLEVELTON - JAVASCRIPT
   ======================================== */

// Aguardar o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Landing Page Wellevelton carregada com sucesso!');
    
    // Inicializar todas as funcionalidades
    initializeDarkMode();
    initializeMobileMenu();
    initializeSmoothScrolling();
    initializeBackToTop();
    initializePortfolioFilters();
    initializeContactForm();
    initializeAnimations();
    initializeParticles();
    initializeCounters();
    initializeScrollAnimations();
});

/* ========================================
   FUNCIONALIDADE DE MODO ESCURO
   ======================================== */
function initializeDarkMode() {
    // Elementos do toggle de modo escuro
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');
    
    // Verificar se há preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Aplicar tema inicial baseado na preferência salva ou do sistema
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcons(true);
    }
    
    // Função para atualizar ícones do modo escuro
    function updateDarkModeIcons(isDark) {
        const icons = [
            darkModeToggle?.querySelector('i'),
            darkModeToggleMobile?.querySelector('i')
        ].filter(Boolean);
        
        icons.forEach(icon => {
            if (isDark) {
                icon.className = 'fas fa-sun';
            } else {
                icon.className = 'fas fa-moon';
            }
        });
        
        // Atualizar tooltips
        if (darkModeToggle) {
            darkModeToggle.title = isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro';
        }
        if (darkModeToggleMobile) {
            darkModeToggleMobile.title = isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro';
        }
    }
    
    // Função para alternar o tema
    function toggleDarkMode() {
        const isDark = document.body.classList.toggle('dark-mode');
        
        // Salvar preferência no localStorage
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Atualizar ícones
        updateDarkModeIcons(isDark);
        
        // Mostrar notificação
        showNotification(
            isDark ? 'Modo escuro ativado! 🌙' : 'Modo claro ativado! ☀️',
            'info'
        );
        
        // Adicionar efeito de transição
        document.body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    }
    
    // Event listeners para os botões de toggle
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    if (darkModeToggleMobile) {
        darkModeToggleMobile.addEventListener('click', toggleDarkMode);
    }
    
    // Detectar mudanças na preferência do sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        // Só aplicar se não houver preferência salva pelo usuário
        if (!localStorage.getItem('theme')) {
            const isDark = e.matches;
            if (isDark) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
            updateDarkModeIcons(isDark);
        }
    });
}

/* ========================================
   MENU MOBILE
   ======================================== */
function initializeMobileMenu() {
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            // Alternar visibilidade do menu
            mobileMenu.classList.toggle('hidden');
            
            // Alternar ícone do botão
            const icon = mobileMenuButton.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-xl';
            } else {
                icon.className = 'fas fa-times text-xl';
            }
        });
        
        // Fechar menu ao clicar em um link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuButton.querySelector('i');
                icon.className = 'fas fa-bars text-xl';
            });
        });
    }
}

/* ========================================
   SCROLL SUAVE
   ======================================== */
function initializeSmoothScrolling() {
    // Selecionar todos os links internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calcular posição considerando o header fixo
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                // Scroll suave para o elemento
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ========================================
   BOTÃO VOLTAR AO TOPO
   ======================================== */
function initializeBackToTop() {
    const backToTopButton = document.getElementById('backToTop');
    
    if (backToTopButton) {
        // Mostrar/ocultar botão baseado no scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });
        
        // Scroll para o topo ao clicar
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/* ========================================
   FILTROS DE PORTFÓLIO
   ======================================== */
function initializePortfolioFilters() {
    const filterButtons = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remover classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            // Filtrar itens do portfólio
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease-out forwards';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Mostrar notificação
            const filterText = filter === 'all' ? 'Todos os projetos' : 
                             filter === 'web' ? 'Projetos Web' :
                             filter === 'mobile' ? 'Aplicações Mobile' : 'Consultoria';
            showNotification(`Mostrando: ${filterText}`, 'info');
        });
    });
}

/* ========================================
   FORMULÁRIO DE CONTATO
   ======================================== */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obter dados do formulário
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Validação básica
            if (!name || !email || !subject || !message) {
                showNotification('Por favor, preencha todos os campos.', 'error');
                return;
            }
            
            // Simular envio (em produção, aqui seria uma requisição AJAX)
            showNotification('Enviando mensagem...', 'info');
            
            setTimeout(() => {
                // Simular sucesso
                showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                
                // Limpar formulário
                contactForm.reset();
                
                // Adicionar efeito de confirmação
                const submitButton = contactForm.querySelector('button[type="submit"]');
                const originalText = submitButton.innerHTML;
                submitButton.innerHTML = '<i class="fas fa-check mr-2"></i>Enviado!';
                submitButton.style.background = 'var(--vibrant-green)';
                
                setTimeout(() => {
                    submitButton.innerHTML = originalText;
                    submitButton.style.background = '';
                }, 2000);
                
            }, 800);
        });
    }
}

/* ========================================
   ANIMAÇÕES E EFEITOS
   ======================================== */
function initializeAnimations() {
    // Adicionar classes de animação aos elementos
    const animatedElements = document.querySelectorAll('.animate-fadeInUp, .animate-fadeInLeft, .animate-fadeInRight');
    
    // Observer para animações baseadas em scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    // Efeito de parallax suave no hero
    const heroSection = document.querySelector('#home');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        });
    }
}

/* ========================================
   PARTÍCULAS FLUTUANTES
   ======================================== */
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    
    if (particlesContainer) {
        const particleCount = 20;
        
        // Criar partículas dinamicamente
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posição aleatória
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Tamanho aleatório
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Delay e duração aleatórios
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.animationDuration = (Math.random() * 5 + 5) + 's';
            
            particlesContainer.appendChild(particle);
        }
    }
}

/* ========================================
   CONTADORES ANIMADOS
   ======================================== */
function initializeCounters() {
    const counters = document.querySelectorAll('.counter');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 1000; // 1 segundo (mais rápido)
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

/* ========================================
   ANIMAÇÕES DE SCROLL
   ======================================== */
function initializeScrollAnimations() {
    // Adicionar classe fade-in-on-scroll aos elementos
    const elementsToAnimate = document.querySelectorAll('.service-card, .portfolio-card, .stat-item');
    
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in-on-scroll');
    });
    
    // Observer para animações de entrada
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.fade-in-on-scroll').forEach(element => {
        scrollObserver.observe(element);
    });
}

/* ========================================
   SISTEMA DE NOTIFICAÇÕES
   ======================================== */
function showNotification(message, type = 'info') {
    const notificationContainer = document.getElementById('notificationContainer');
    
    if (notificationContainer) {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Adicionar à página
        notificationContainer.appendChild(notification);
        
        // Remover após 5 segundos
        setTimeout(() => {
            notification.style.animation = 'fadeInRight 0.3s ease-out reverse';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
        
        // Remover ao clicar
        notification.addEventListener('click', function() {
            this.style.animation = 'fadeInRight 0.3s ease-out reverse';
            setTimeout(() => {
                if (this.parentNode) {
                    this.parentNode.removeChild(this);
                }
            }, 300);
        });
    }
}

/* ========================================
   UTILITÁRIOS E HELPER FUNCTIONS
   ======================================== */

// Função para debounce (otimizar performance)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Função para throttle (limitar frequência de execução)
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Função para verificar se elemento está visível
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Função para obter parâmetros da URL
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

/* ========================================
   EVENT LISTENERS GLOBAIS
   ======================================== */

// Otimizar scroll com throttle
window.addEventListener('scroll', throttle(function() {
    // Atualizar posição do header baseado no scroll
    const header = document.querySelector('header');
    if (header) {
        if (window.pageYOffset > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.8)';
            header.style.backdropFilter = 'blur(8px)';
        }
    }
}, 16)); // ~60fps

// Resize handler com debounce
window.addEventListener('resize', debounce(function() {
    // Recalcular posições e tamanhos se necessário
    console.log('Janela redimensionada');
}, 250));

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K para toggle do modo escuro
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const darkModeToggle = document.getElementById('darkModeToggle');
        if (darkModeToggle) {
            darkModeToggle.click();
        }
    }
    
    // Escape para fechar menu mobile
    if (e.key === 'Escape') {
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const mobileMenuButton = document.querySelector('.mobile-menu-button');
            if (mobileMenuButton) {
                const icon = mobileMenuButton.querySelector('i');
                icon.className = 'fas fa-bars text-xl';
            }
        }
    }
});

/* ========================================
   PERFORMANCE E OTIMIZAÇÕES
   ======================================== */

// Lazy loading para imagens (se houver)
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Preload de recursos críticos
function preloadCriticalResources() {
    // Preload de fontes críticas
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
}

/* ========================================
   INICIALIZAÇÃO FINAL
   ======================================== */

// Executar após um pequeno delay para garantir que tudo foi carregado
setTimeout(() => {
    // Inicializar lazy loading se necessário
    initializeLazyLoading();
    
    // Preload de recursos críticos
    preloadCriticalResources();
    
    // Mostrar notificação de boas-vindas
    showNotification('Bem-vindo ao portfólio do Wellevelton! 🚀', 'success');
    
    console.log('✅ Todas as funcionalidades foram inicializadas com sucesso!');
}, 50);

/* ========================================
   FIM DO JAVASCRIPT
   ======================================== */ 