import { useState, useEffect } from 'react'

import perfilImg from './assets/perfil.jpeg' // Importe a imagem de perfil
import ProjectCard from './assets/components/ProjectCard' // Importe o componente
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Inicializa todas as funcionalidades após o componente montar
    initializePortfolio();
  }, []);

  const initializePortfolio = () => {
    // Número do WhatsApp (formato internacional sem + ou espaços)
    const PHONE_NUMBER = '558699865063'; // Seu número correto

    // ---------- MENU HAMBURGER ----------
    const hamburger = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navbarNav');
    
    if(hamburger && navMenu) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if(icon && icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else if(icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if(window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    const icon = hamburger.querySelector('i');
                    if(icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
        
        window.addEventListener('resize', () => {
            if(window.innerWidth > 768 && navMenu) {
                navMenu.classList.remove('active');
                const icon = hamburger.querySelector('i');
                if(icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }
    
    // ---------- ANIMAÇÃO DAS BARRAS DE PROGRESSO ----------
    const progressBars = document.querySelectorAll('.progress-fill');
    let animated = false;
    
    function animateProgress() {
        if(animated) return;
        const aboutSection = document.getElementById('sobre');
        if(aboutSection) {
            const rect = aboutSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if(rect.top <= windowHeight - 100 && rect.bottom >= 0) {
                progressBars.forEach(bar => {
                    const progressValue = bar.getAttribute('data-progress');
                    if(progressValue) {
                        bar.style.width = progressValue + '%';
                    }
                });
                animated = true;
            }
        }
    }
    
    // ---------- ACTIVE LINK NO SCROLL ----------
    function setActiveLinkOnScroll() {
        const sections = [
            { id: 'sobre', linkSelector: 'a[href="#sobre"]' },
            { id: 'projetos', linkSelector: 'a[href="#projetos"]' },
            { id: 'contato', linkSelector: 'a[href="#contato"]' }
        ];
        let currentSection = '';
        const scrollPosition = window.scrollY + 150;
        
        for(let section of sections) {
            const element = document.getElementById(section.id);
            if(element) {
                const offsetTop = element.offsetTop;
                const offsetBottom = offsetTop + element.offsetHeight;
                if(scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                    currentSection = section.id;
                    break;
                }
            }
        }
        if(window.scrollY < 100) currentSection = 'sobre';
        
        sections.forEach(section => {
            const link = document.querySelector(section.linkSelector);
            if(link) {
                if(currentSection === section.id) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }
    
    // Toast message
    function showToastMessage(message, bgColor = '#1e293b') {
        const existingToast = document.querySelector('.toast-msg');
        if(existingToast) existingToast.remove();
        const toast = document.createElement('div');
        toast.className = 'toast-msg';
        toast.textContent = message;
        toast.style.backgroundColor = bgColor;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '8px';
        toast.style.color = 'white';
        toast.style.zIndex = '9999';
        toast.style.fontSize = '14px';
        toast.style.fontWeight = '500';
        toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => {
                if(toast.parentNode) toast.remove();
            }, 300);
        }, 3500);
    }
    
    // Função para abrir WhatsApp com texto personalizado
    function openWhatsApp(textMessage) {
        const encodedText = encodeURIComponent(textMessage);
        const url = `https://wa.me/${PHONE_NUMBER}?text=${encodedText}`;
        window.open(url, '_blank');
    }
    
    // ---------- FORMULÁRIO: ENVIA DADOS PARA O WHATSAPP ----------
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        // Remove event listener antigo se existir
        const newForm = contactForm.cloneNode(true);
        contactForm.parentNode.replaceChild(newForm, contactForm);
        
        newForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const msgInput = document.getElementById('message');
            
            const name = nameInput ? nameInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const message = msgInput ? msgInput.value.trim() : '';
            
            if(!name || !email || !email.includes('@') || !message) {
                showToastMessage('⚠️ Por favor, preencha todos os campos corretamente (nome, e-mail válido e mensagem).', '#dc2626');
                return;
            }
            
            const whatsappText = `*Novo contato do portfólio!*\n\n*Nome:* ${name}\n*E-mail:* ${email}\n*Mensagem:*\n${message}`;
            openWhatsApp(whatsappText);
            showToastMessage('📱 Redirecionando para o WhatsApp...', '#10b981');
            
            setTimeout(() => {
                if(nameInput) nameInput.value = '';
                if(emailInput) emailInput.value = '';
                if(msgInput) msgInput.value = '';
            }, 500);
        });
    }
    
    // ---------- BOTÃO "CONVERSAR DIRETAMENTE" ----------
    const directBtn = document.getElementById('directWhatsAppBtn');
    if(directBtn) {
        directBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const defaultMsg = 'Olá! Vi seu portfólio e gostaria de conversar sobre uma oportunidade.';
            openWhatsApp(defaultMsg);
            showToastMessage('📱 Abrindo WhatsApp para conversa direta', '#25D366');
        });
    }
    
    // ---------- INICIALIZAÇÃO ----------
    window.addEventListener('load', () => {
        animateProgress();
        setActiveLinkOnScroll();
        if(!animated) {
            const aboutRect = document.getElementById('sobre')?.getBoundingClientRect();
            if(aboutRect && aboutRect.top < window.innerHeight - 50) {
                animateProgress();
            }
        }
    });
    window.addEventListener('scroll', () => {
        animateProgress();
        setActiveLinkOnScroll();
    });
    setTimeout(() => {
        animateProgress();
        setActiveLinkOnScroll();
    }, 200);
    
    // Suavidade nos links internos
    document.querySelectorAll('.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId && targetId !== '#') {
                const targetEl = document.querySelector(targetId);
                if(targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    setTimeout(() => setActiveLinkOnScroll(), 100);
                }
            }
        });
    });
  };

  return (
    <>
      <header className="header">
        <div className="logo">Portifolio</div>
        <button className="hamburger" id="hamburgerBtn" aria-label="Menu"><i className="fas fa-bars"></i></button>
        <nav className="navbar" id="navbarNav">
            <ul>
                <li><a href="#sobre" className="nav-link">Sobre mim</a></li>
                <li><a href="#projetos" className="nav-link">Projetos</a></li>
                <li><a href="#contato" className="nav-link">Contato</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="sobre" className="section">
            <h2 className="section-title">Sobre mim</h2>
            <div className="about-grid">
                <div className="about-card">
                    <img src={perfilImg} className="avatar-img" alt="Foto de Perfil" />
                    <div className="about-text">
                        <h3>Edinalva Alves da Silva Santos</h3>
                        <p style={{color:"#475569", marginTop:"0.5rem"}}>Desenvolvedor Front-end & UI entusiasta</p>
                        <p style={{marginTop:"1rem"}}>Sou Edinalva Alves da Silva Santos, tenho 47 anos, sou mãe de quatro
                            filhos e moro em Barro Duro – PI. Tenho Ensino Médio completo na modalidade Magistério,
                            formação como Auxiliar de Enfermagem e cursos de Cuidador de Idosos e Cuidador de Crianças
                            Especiais.
                            Atualmente, estou cursando Sistema de Comunicação para Internet, ampliando meus
                            conhecimentos no processo de ensino e aprendizagem. Pretendo cursar Técnico de Enfermagem
                            para continuar me qualificando profissionalmente. Valorizo muito minha família e os momentos
                            de convivência e lazer.</p>
                        <div className="badge-container">
                            <span className="badge"><i className="fas fa-code"></i> HTML, CSS, JS</span>
                        </div>
                    </div>
                </div>
                <div className="skills-list">
                    <h4><i className="fas fa-chart-line"></i> Hard Skills</h4>
                    <div className="skill-item"><span className="skill-name">HTML5 & CSS3</span>
                        <div className="progress-bar">
                            <div className="progress-fill" data-progress="92"></div>
                        </div>
                    </div>
                    <div className="skill-item"><span className="skill-name">JavaScript</span>
                        <div className="progress-bar">
                            <div className="progress-fill" data-progress="88"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="projetos" className="section">
            <h2 className="section-title">Projetos</h2>
            <div className="projects-grid">
                <ProjectCard 
                    titulo="Em Andamento" 
                    descricao="Projeto em desenvolvimento" 
                    link="#"
                />
                
                
            </div>
        </section>

        <section id="contato" className="section">
            <h2 className="section-title">Contato</h2>
            <div className="contact-wrapper">
                <div className="contact-form">
                    <h4><i className="fas fa-paper-plane"></i> Envie uma mensagem</h4>
                    <form id="contactForm">
                        <div className="form-group"><input type="text" id="name" placeholder="Seu nome" /></div>
                        <div className="form-group"><input type="email" id="email" placeholder="Seu email" /></div>
                        <div className="form-group"><textarea id="message" rows="4"
                                placeholder="Sua mensagem..."></textarea></div>
                        <button type="submit" style={{marginTop: '1rem', padding: '10px 20px', backgroundColor: '#25D366', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer'}}>Enviar mensagem</button>
                    </form>
                    <a href="#" id="directWhatsAppBtn" target="_blank" style={{display: 'inline-block', marginTop: '1rem', textDecoration: 'none'}}><i
                            className="fab fa-whatsapp"></i> Conversar diretamente no WhatsApp</a>
                </div>
            </div>

            <div className="contact-info">
                <h4><i className="fas fa-address-card"></i> Meu GitHub</h4>
                <div className="social-links">
                    <a href="https://github.com/edinalvacpu300?tab=repositories" target="_blank" rel="noopener noreferrer"><i className="fab fa-github"></i></a>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <p>© 2026 Edinalva Alves da Silva Santos</p>
    </footer>
    </>
  )
}

export default App