/* ========================================
   PORTAFOLIO PROFESIONAL - ALEJANDRO IBAÑEZ
   JavaScript para funcionalidades interactivas
   ======================================== */

// ========================================
// CONFIGURACIÓN INICIAL Y VARIABLES GLOBALES
// ========================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio de Alejandro Ibañez cargado correctamente');
    
    // Inicializar todas las funcionalidades
    initializeNavigation();
    initializeSkillsAnimation();
    initializeProjectModals();
    initializeContactForm();
    initializeScrollEffects();
});

// ========================================
// NAVEGACIÓN RESPONSIVE Y SMOOTH SCROLL
// ========================================

function initializeNavigation() {
    // Obtener elementos del DOM
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Función para alternar el menú móvil
    function toggleMobileMenu() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animar las barras del hamburguesa
        const bars = hamburger.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (hamburger.classList.contains('active')) {
                // Crear efecto de X
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                // Volver al estado original
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    }
    
    // Event listener para el botón hamburguesa
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Cerrar menú móvil al hacer clic en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Smooth scroll para navegación interna
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Solo procesar enlaces internos (que empiecen con #)
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Calcular posición considerando navbar fijo
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                    
                    // Scroll suave hacia el elemento
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Efecto de navbar al hacer scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(33, 33, 59, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ========================================
// ANIMACIÓN DE HABILIDADES (BARRAS DE PROGRESO)
// ========================================

function initializeSkillsAnimation() {
    // Función para animar las barras de habilidades
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            if (targetWidth) {
                // Aplicar la animación con un pequeño delay para efecto escalonado
                setTimeout(() => {
                    bar.style.width = targetWidth;
                }, 200);
            }
        });
    }
    
    // Observer para detectar cuando la sección de habilidades es visible
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    // Desconectar el observer después de la primera animación
                    observer.disconnect();
                }
            });
        }, {
            threshold: 0.3 // Activar cuando el 30% de la sección sea visible
        });
        
        observer.observe(skillsSection);
    }
}

// ========================================
// MODALES DE PROYECTOS
// ========================================

function initializeProjectModals() {
    // Datos de los proyectos (basados en experiencia real)
    const projectsData = {
        1: {
            title: "Desarrollo de Nuevas Tecnologías de Inspección",
            image: "https://picsum.photos/800/400?random=1",
            description: "Desarrollo e implementación de 3 nuevos servicios de inspección para la industria Oil & Gas: inspección con Tomografía Magnética (técnica rusa), inspecciones internas instrumentadas (ILI) con acuerdo de distribución con GE PII, y servicio de inspección de soldaduras usando Ultrasonido Semi-automático (Phased Array + TOFD).",
            technologies: ["ILI Tools", "Magnetic Tomography", "Phased Array Ultrasound", "TOFD", "GE PII", "Transkor K", "Russian Technology"],
            results: [
                "USD$ 4 MM en ventas con nuevas tecnologías (2007-2008)",
                "Incorporación de 3 nuevos servicios especializados",
                "Acuerdo de distribución con General Electric PII",
                "Implementación de técnica rusa de Tomografía Magnética",
                "Servicio de inspección de soldaduras automatizado"
            ],
            challenges: "La integración de tecnologías de diferentes proveedores internacionales (GE PII, Transkor K) y la adaptación de técnicas rusas al mercado latinoamericano. También se enfrentó la capacitación de personal técnico en nuevas metodologías.",
            impact: "Este proyecto estableció a Tecnicontrol como líder en tecnologías de inspección avanzadas en LATAM, generando ventas significativas y posicionando la empresa como innovadora en el sector."
        },
        2: {
            title: "Proyecto ILI PDVSA Occidente - Venezuela",
            image: "https://picsum.photos/800/400?random=2",
            description: "Gestión del proyecto de inspección con Herramientas Instrumentadas (ILI) de PDVSA Occidente en Ciudad Ojeda, Estado Zulia, Venezuela. Proyecto complejo que involucró coordinación con GE PII para suministro de equipos (Smart Pigs), repuestos y personal especializado, en un contexto político desafiante.",
            technologies: ["ILI Tools", "Smart Pigs", "GE PII Equipment", "Project Management", "Venezuela Operations", "Political Risk Management"],
            results: [
                "Contrato exitoso con PDVSA Occidente por USD$ 7 MM",
                "Gestión de proyecto en contexto político complejo",
                "Coordinación exitosa con GE PII para suministros",
                "Gestión de relaciones con PDVSA y proveedores locales",
                "Limitación de pérdidas en proyecto crítico"
            ],
            challenges: "La complejidad política de Venezuela, restricciones para usar herramientas alquiladas por GE PII, y la coordinación con múltiples stakeholders en un ambiente desafiante. También se enfrentó la gestión de proveedores locales y relaciones con PDVSA.",
            impact: "Este proyecto demostró la capacidad de gestión en contextos políticos complejos y estableció relaciones sólidas con PDVSA, generando oportunidades adicionales por más de USD$ 60 MM en licitaciones futuras."
        },
        3: {
            title: "Expansión LATAM - PIPECARE Operations",
            image: "https://picsum.photos/800/400?random=3",
            description: "Liderazgo de operaciones en LATAM para PIPECARE, desarrollando proyectos en Colombia, Bolivia, Perú, Argentina y Chile. Gestión de equipos multiculturales y multinacionales, incluyendo profesionales de Rusia, India, Filipinas, Brasil y Colombia. Supervisión de flota de 42 herramientas y 3 project managers.",
            technologies: ["CLP-MFL/IMU Tools", "Multicultural Team Management", "LATAM Operations", "Project Management", "Strategic Partnerships", "Operations Management"],
            results: [
                "43 corridas (CLP-MFL/IMU) completadas exitosamente",
                "Proyectos desarrollados en 5 países simultáneamente",
                "Acuerdos formales con AESA (Argentina) y Grupo Priner (Brasil)",
                "Gestión de flota de 42 herramientas especializadas",
                "Supervisión de 3 project managers y equipos técnicos"
            ],
            challenges: "La coordinación de equipos multiculturales y multinacionales en diferentes países, la gestión de una flota compleja de herramientas de inspección, y el desarrollo de alianzas estratégicas en mercados diversos. También se enfrentó la logística de operaciones en múltiples países simultáneamente.",
            impact: "Este proyecto consolidó la presencia de PIPECARE en LATAM, estableciendo alianzas estratégicas sólidas y demostrando capacidad de gestión de operaciones complejas en múltiples países. Generó oportunidades de crecimiento significativas en la región."
        }
    };
    
    // Obtener elementos del DOM
    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.modal-close');
    const projectButtons = document.querySelectorAll('.project-btn');
    
    // Función para mostrar el modal con datos del proyecto
    function showProjectModal(projectId) {
        const project = projectsData[projectId];
        if (!project) return;
        
        // Crear contenido HTML del modal
        const modalHTML = `
            <div class="modal-project">
                <div class="modal-header">
                    <h2 class="modal-title">${project.title}</h2>
                </div>
                
                <div class="modal-image">
                    <img src="${project.image}" alt="${project.title}" class="project-modal-img">
                </div>
                
                <div class="modal-body-content">
                    <div class="project-section">
                        <h3>Descripción del Proyecto</h3>
                        <p>${project.description}</p>
                    </div>
                    
                    <div class="project-section">
                        <h3>Tecnologías Utilizadas</h3>
                        <div class="tech-tags">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                    </div>
                    
                    <div class="project-section">
                        <h3>Resultados Obtenidos</h3>
                        <ul class="results-list">
                            ${project.results.map(result => `<li>${result}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="project-section">
                        <h3>Desafíos Principales</h3>
                        <p>${project.challenges}</p>
                    </div>
                    
                    <div class="project-section">
                        <h3>Impacto en la Industria</h3>
                        <p>${project.impact}</p>
                    </div>
                </div>
            </div>
        `;
        
        // Insertar contenido en el modal
        modalContent.innerHTML = modalHTML;
        
        // Mostrar el modal con animación
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevenir scroll del body
        
        // Animación de entrada
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }
    
    // Función para cerrar el modal
    function closeModal() {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restaurar scroll del body
        }, 300);
    }
    
    // Event listeners para botones de proyectos
    projectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            showProjectModal(projectId);
        });
    });
    
    // Event listener para cerrar con el botón X
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Event listener para cerrar haciendo clic fuera del modal
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
}

// ========================================
// FORMULARIO DE CONTACTO
// ========================================

function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        // Función para validar el formulario
        function validateForm(formData) {
            const errors = [];
            
            // Validar nombre
            if (!formData.nombre || formData.nombre.trim().length < 2) {
                errors.push('El nombre debe tener al menos 2 caracteres');
            }
            
            // Validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!formData.correo || !emailRegex.test(formData.correo)) {
                errors.push('Por favor, ingresa un email válido');
            }
            
            // Validar mensaje
            if (!formData.mensaje || formData.mensaje.trim().length < 10) {
                errors.push('El mensaje debe tener al menos 10 caracteres');
            }
            
            return errors;
        }
        
        // Función para mostrar mensajes de error
        function showErrors(errors) {
            // Limpiar errores anteriores
            const existingErrors = document.querySelectorAll('.form-error');
            existingErrors.forEach(error => error.remove());
            
            // Mostrar nuevos errores
            errors.forEach(error => {
                const errorElement = document.createElement('div');
                errorElement.className = 'form-error';
                errorElement.style.color = '#dc3545';
                errorElement.style.fontSize = '0.9rem';
                errorElement.style.marginTop = '0.5rem';
                errorElement.textContent = error;
                
                // Insertar después del formulario
                contactForm.appendChild(errorElement);
            });
        }
        
        // Función para mostrar mensaje de éxito
        function showSuccess() {
            const successElement = document.createElement('div');
            successElement.className = 'form-success';
            successElement.style.color = '#28a745';
            successElement.style.fontSize = '1rem';
            successElement.style.marginTop = '1rem';
            successElement.style.padding = '1rem';
            successElement.style.backgroundColor = '#d4edda';
            successElement.style.border = '1px solid #c3e6cb';
            successElement.style.borderRadius = '8px';
            successElement.innerHTML = '<strong>¡Mensaje enviado correctamente!</strong><br>Te contactaré pronto.';
            
            // Limpiar errores anteriores
            const existingErrors = document.querySelectorAll('.form-error');
            existingErrors.forEach(error => error.remove());
            
            // Insertar mensaje de éxito
            contactForm.appendChild(successElement);
            
            // Limpiar formulario
            contactForm.reset();
        }
        
        // Event listener para el envío del formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenir envío real del formulario
            
            // Obtener datos del formulario
            const formData = {
                nombre: document.getElementById('nombre').value,
                correo: document.getElementById('correo').value,
                mensaje: document.getElementById('mensaje').value
            };
            
            // Validar formulario
            const errors = validateForm(formData);
            
            if (errors.length > 0) {
                showErrors(errors);
            } else {
                // Simular envío exitoso
                console.log('Formulario enviado correctamente');
                console.log('Datos del formulario:', formData);
                
                // Mostrar mensaje de éxito
                showSuccess();
            }
        });
        
        // Validación en tiempo real para mejorar UX
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                const formData = {
                    nombre: document.getElementById('nombre').value,
                    correo: document.getElementById('correo').value,
                    mensaje: document.getElementById('mensaje').value
                };
                
                const errors = validateForm(formData);
                const fieldErrors = errors.filter(error => {
                    if (this.id === 'nombre') return error.includes('nombre');
                    if (this.id === 'correo') return error.includes('email');
                    if (this.id === 'mensaje') return error.includes('mensaje');
                    return false;
                });
                
                // Limpiar errores específicos del campo
                const existingFieldErrors = this.parentNode.querySelectorAll('.field-error');
                existingFieldErrors.forEach(error => error.remove());
                
                if (fieldErrors.length > 0) {
                    const errorElement = document.createElement('div');
                    errorElement.className = 'field-error';
                    errorElement.style.color = '#dc3545';
                    errorElement.style.fontSize = '0.8rem';
                    errorElement.style.marginTop = '0.25rem';
                    errorElement.textContent = fieldErrors[0];
                    
                    this.parentNode.appendChild(errorElement);
                }
            });
        });
    }
}

// ========================================
// EFECTOS DE SCROLL Y ANIMACIONES
// ========================================

function initializeScrollEffects() {
    // Función para animar elementos cuando son visibles
    function animateOnScroll() {
        const elements = document.querySelectorAll('.experience-card, .project-card, .skill-category');
        
        elements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                // Añadir delay escalonado para efecto de cascada
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }
    
    // Configurar estilos iniciales para animación
    const animatedElements = document.querySelectorAll('.experience-card, .project-card, .skill-category');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Event listener para scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Ejecutar una vez al cargar la página
    animateOnScroll();
    
    // Efecto parallax suave para la sección hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// ========================================
// FUNCIONES UTILITARIAS
// ========================================

// Función para debounce (optimizar eventos de scroll)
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

// Aplicar debounce a funciones de scroll
const debouncedScrollHandler = debounce(function() {
    // Aquí se pueden agregar más funciones de scroll optimizadas
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// ========================================
// MANEJO DE ERRORES Y LOGGING
// ========================================

// Función para logging de errores
function logError(error, context) {
    console.error(`Error en ${context}:`, error);
    
    // En un entorno de producción, aquí se podría enviar el error a un servicio de logging
    // como Sentry, LogRocket, etc.
}

// Wrapper para funciones que pueden fallar
function safeExecute(func, context) {
    try {
        return func();
    } catch (error) {
        logError(error, context);
    }
}

// ========================================
// INICIALIZACIÓN FINAL
// ========================================

// Verificar que todas las funcionalidades se inicialicen correctamente
window.addEventListener('load', function() {
    console.log('Portfolio completamente cargado');
    
    // Verificar que todos los elementos críticos estén presentes
    const criticalElements = [
        '.navbar',
        '.hero',
        '.experience',
        '.skills',
        '.projects',
        '.contact'
    ];
    
    criticalElements.forEach(selector => {
        const element = document.querySelector(selector);
        if (!element) {
            console.warn(`Elemento crítico no encontrado: ${selector}`);
        }
    });
});

// ========================================
// COMPATIBILIDAD Y POLYFILLS
// ========================================

// Polyfill para IntersectionObserver (para navegadores más antiguos)
if (!window.IntersectionObserver) {
    console.warn('IntersectionObserver no soportado, algunas animaciones pueden no funcionar');
    
    // Fallback simple para animaciones
    window.addEventListener('scroll', function() {
        const elements = document.querySelectorAll('.skill-progress');
        elements.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            if (targetWidth) {
                bar.style.width = targetWidth;
            }
        });
    });
}

// ========================================
// EXPORTAR FUNCIONES PARA TESTING (OPCIONAL)
// ========================================

// En un entorno de testing, estas funciones podrían ser exportadas
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeNavigation,
        initializeSkillsAnimation,
        initializeProjectModals,
        initializeContactForm,
        initializeScrollEffects
    };
}
