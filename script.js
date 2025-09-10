// ===== APLICACIÓN VITA - JAVASCRIPT =====
// Este archivo contiene toda la lógica de la aplicación

class VitaApp {
    constructor() {
        // Configuración inicial
        this.currentScreen = 'login';
        this.userName = '';
        this.userType = null; // 'normal', 'affiliate', 'premium'
        this.chatHistory = [];
        
        // Respuestas predefinidas de Sisa
        this.sisaResponses = {
            'gastritis': 'Te recomiendo sopa de verduras con quinua, ligera y calmante. También puedes probar avena con plátano y manzana cocida. Evita alimentos ácidos y picantes.',
            'diabetes': 'Para controlar la diabetes, te sugiero ensalada de espinacas con aguacate, salmón a la plancha y quinoa. Evita azúcares refinados y carbohidratos simples.',
            'colesterol': 'Incluye en tu dieta avena, nueces, pescado azul y vegetales de hoja verde. Un smoothie de espinaca con manzana y linaza es excelente para bajar el colesterol.',
            'presión': 'Reduce el sodio y aumenta el potasio. Te recomiendo ensalada de tomate, pepino y apio, además de plátano y aguacate. Evita alimentos procesados.',
            'peso': 'Para bajar de peso de forma saludable, come más proteínas magras, vegetales y frutas. Un plato de pollo a la plancha con ensalada verde es perfecto.',
            'energía': 'Para más energía, incluye quinoa, batata, nueces y frutas frescas. Un smoothie verde con espinaca, plátano y miel te dará energía natural.',
            'digestión': 'Mejora tu digestión con probióticos como yogurt griego, kéfir y vegetales fermentados. También bebe mucha agua y come fibra.',
            'inmune': 'Fortalece tu sistema inmune con cítricos, jengibre, ajo y vegetales de colores. Un té de jengibre con limón y miel es excelente.',
            'hierro': 'Para combatir la anemia, come espinacas, lentejas, carne magra y frutas cítricas. La vitamina C ayuda a absorber mejor el hierro.',
            'huesos': 'Para huesos fuertes, incluye lácteos, sardinas, vegetales de hoja verde y almendras. La vitamina D también es importante.'
        };
        
        // Inicializar la aplicación
        this.init();
    }

    // ===== INICIALIZACIÓN =====
    init() {
        console.log('🥗 Iniciando aplicación Vita...');
        this.setupEventListeners();
        this.showScreen('login');
    }

    // ===== CONFIGURAR EVENTOS =====
    setupEventListeners() {
        // Selección de tipo de usuario
        const userTypeButtons = document.querySelectorAll('.user-type-btn');
        userTypeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleUserTypeSelection(e));
        });

        // Login
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Registro
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Enlaces de navegación
        const showLogin = document.getElementById('showLogin');
        if (showLogin) {
            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                this.showLoginForm();
            });
        }
        
        const showRegister = document.getElementById('showRegister');
        if (showRegister) {
            showRegister.addEventListener('click', (e) => {
                e.preventDefault();
                this.showRegisterForm();
            });
        }
        
        const backToSelection = document.getElementById('backToSelection');
        if (backToSelection) {
            backToSelection.addEventListener('click', (e) => {
                e.preventDefault();
                this.showUserTypeSelection();
            });
        }

        // ===== USUARIOS NORMALES =====
        // Botones de navegación principal
        const sisaBtn = document.getElementById('sisaBtn');
        if (sisaBtn) {
            sisaBtn.addEventListener('click', () => this.showScreen('chat'));
        }

        const menuBtn = document.getElementById('menuBtn');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => this.showScreen('menu'));
        }

        const ordersBtn = document.getElementById('ordersBtn');
        if (ordersBtn) {
            ordersBtn.addEventListener('click', () => this.showScreen('orders'));
        }

        // Condiciones de salud
        const conditionButtons = document.querySelectorAll('.condition-btn');
        conditionButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleConditionSelection(e));
        });

        const nextFromConditions = document.getElementById('nextFromConditions');
        if (nextFromConditions) {
            nextFromConditions.addEventListener('click', () => this.showScreen('avatarSelection'));
        }

        // Selección de avatar
        const avatarOptions = document.querySelectorAll('.avatar-option');
        avatarOptions.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleAvatarSelection(e));
        });

        const nextFromAvatar = document.getElementById('nextFromAvatar');
        if (nextFromAvatar) {
            nextFromAvatar.addEventListener('click', () => this.showScreen('home'));
        }

        // ===== USUARIOS AFILIADOS =====
        // Categorías de afiliados
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCategorySelection(e));
        });

        const ecokitBtn = document.querySelector('.ecokit-btn');
        if (ecokitBtn) {
            ecokitBtn.addEventListener('click', () => this.showScreen('ecokit'));
        }

        // EcoKit items
        const ecokitItems = document.querySelectorAll('.ecokit-item');
        ecokitItems.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleEcokitSelection(e));
        });

        const orderBtn = document.querySelector('.order-btn');
        if (orderBtn) {
            orderBtn.addEventListener('click', () => this.showScreen('requestForm'));
        }

        // Formulario de solicitud
        const frequencyButtons = document.querySelectorAll('.frequency-btn');
        frequencyButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFrequencySelection(e));
        });

        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => this.handleSubmitRequest());
        }

        // ===== USUARIOS PREMIUM =====
        // Acciones premium
        const premiumButtons = document.querySelectorAll('.premium-btn');
        premiumButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handlePremiumAction(e));
        });

        const upgradeBtn = document.querySelector('.upgrade-btn');
        if (upgradeBtn) {
            upgradeBtn.addEventListener('click', () => this.handleUpgrade());
        }

        // Botones de regreso
        const backButtons = document.querySelectorAll('.back-btn');
        backButtons.forEach(btn => {
            btn.addEventListener('click', () => this.handleBackButton(btn));
        });

        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Chat
        const sendBtn = document.getElementById('sendBtn');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }

        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Mensaje de bienvenida de Sisa
        this.addSisaWelcomeMessage();
    }

    // ===== MANEJO DE PANTALLAS =====
    showScreen(screenName) {
        // Ocultar todas las pantallas
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.remove('active'));

        // Determinar qué pantalla mostrar según el tipo de usuario
        let targetScreenId = screenName + 'Screen';
        
        // Si es la pantalla home, mostrar la correcta según el tipo de usuario
        if (screenName === 'home') {
            if (this.userType === 'affiliate') {
                targetScreenId = 'affiliateHomeScreen';
            } else if (this.userType === 'premium') {
                targetScreenId = 'premiumHomeScreen';
            } else {
                targetScreenId = 'homeScreen';
            }
        }

        // Mostrar la pantalla solicitada
        const targetScreen = document.getElementById(targetScreenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenName;
            
            // Actualizar información del usuario si es necesario
            if (screenName === 'home' || targetScreenId.includes('Home')) {
                this.updateUserInfo();
            }
            
            // Efectos especiales según la pantalla
            if (screenName === 'chat') {
                this.scrollChatToBottom();
            }
        } else {
            console.error(`Pantalla no encontrada: ${targetScreenId}`);
        }
    }

    // ===== SELECCIÓN DE TIPO DE USUARIO =====
    handleUserTypeSelection(e) {
        const userType = e.currentTarget.dataset.type;
        this.userType = userType;
        
        // Mostrar formulario de registro para nuevos usuarios
        this.showRegisterForm();
        
        // Actualizar títulos según el tipo de usuario
        this.updateFormTitles(userType);
    }

    updateFormTitles(userType) {
        const registerTitle = document.getElementById('registerTitle');
        const registerSubtitle = document.getElementById('registerSubtitle');
        
        switch(userType) {
            case 'normal':
                registerTitle.textContent = 'Crear Cuenta';
                registerSubtitle.textContent = 'Únete a la comunidad Vita';
                break;
            case 'affiliate':
                registerTitle.textContent = 'Cuenta de Proveedor';
                registerSubtitle.textContent = '(Cafeterías / Restaurantes Asociados)';
                break;
            case 'premium':
                registerTitle.textContent = 'Plan Premium';
                registerSubtitle.textContent = 'Accede a funcionalidades avanzadas';
                break;
        }
    }

    showUserTypeSelection() {
        document.querySelector('.user-type-selection').style.display = 'block';
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'none';
        document.getElementById('showLogin').style.display = 'none';
        document.getElementById('showRegister').style.display = 'none';
        document.getElementById('backToSelection').style.display = 'none';
    }

    showLoginForm() {
        document.querySelector('.user-type-selection').style.display = 'none';
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
        document.getElementById('showLogin').style.display = 'none';
        document.getElementById('showRegister').style.display = 'block';
        document.getElementById('backToSelection').style.display = 'block';
    }

    showRegisterForm() {
        document.querySelector('.user-type-selection').style.display = 'none';
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
        document.getElementById('showLogin').style.display = 'block';
        document.getElementById('showRegister').style.display = 'none';
        document.getElementById('backToSelection').style.display = 'block';
    }

    // ===== LOGIN =====
    handleLogin(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Validación simple (en una app real, esto sería más complejo)
        if (username.trim() && password.trim()) {
            this.userName = username;
            this.showScreen('home');
            this.updateUserInfo();
            this.showNotification('¡Bienvenido a Vita! 🥗', 'success');
        } else {
            this.showNotification('Por favor, completa todos los campos', 'error');
        }
    }

    // ===== REGISTRO =====
    handleRegister(e) {
        e.preventDefault();
        
        const username = document.getElementById('regUsername').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const birthday = document.getElementById('regBirthday').value;
        const address = document.getElementById('regAddress').value;
        const acceptTerms = document.getElementById('acceptTerms').checked;

        // Validación
        if (username.trim() && email.trim() && password.trim() && birthday && address && acceptTerms) {
            this.userName = username;
            this.showScreen('home');
            this.updateUserInfo();
            
            // Mensaje según el tipo de usuario
            let message = '¡Bienvenido a Vita! 🥗';
            if (this.userType === 'affiliate') {
                message = '¡Bienvenido como Aliado Vita! 🤝';
            } else if (this.userType === 'premium') {
                message = '¡Bienvenido al Plan Premium! 👑';
            }
            
            this.showNotification(message, 'success');
        } else {
            this.showNotification('Por favor, completa todos los campos y acepta los términos', 'error');
        }
    }

    updateUserInfo() {
        const userDetails = document.querySelector('.user-details h2');
        if (userDetails) {
            userDetails.textContent = `¡Hola, ${this.userName}!`;
        }
    }

    // ===== LOGOUT =====
    handleLogout() {
        this.userName = '';
        this.userType = null;
        this.chatHistory = [];
        this.showScreen('login');
        
        // Limpiar formularios
        const username = document.getElementById('username');
        const password = document.getElementById('password');
        if (username) username.value = '';
        if (password) password.value = '';
        
        this.showNotification('¡Hasta luego! 👋', 'info');
    }

    // ===== USUARIOS NORMALES =====
    handleConditionSelection(e) {
        const condition = e.currentTarget.dataset.condition;
        this.selectedCondition = condition;
        
        // Remover selección anterior
        document.querySelectorAll('.condition-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Marcar como seleccionado
        e.currentTarget.classList.add('selected');
        
        this.showNotification(`Condición seleccionada: ${condition}`, 'info');
    }

    handleAvatarSelection(e) {
        const avatar = e.currentTarget.dataset.avatar;
        this.selectedAvatar = avatar;
        
        // Remover selección anterior
        document.querySelectorAll('.avatar-option').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Marcar como seleccionado
        e.currentTarget.classList.add('selected');
        
        this.showNotification(`Avatar seleccionado: ${avatar}`, 'info');
    }

    // ===== USUARIOS AFILIADOS =====
    handleCategorySelection(e) {
        const category = e.currentTarget.dataset.category;
        
        switch(category) {
            case 'delivery':
                this.showScreen('deliveryTracking');
                break;
            case 'local':
                this.showNotification('Gestión de local - En desarrollo', 'info');
                break;
            case 'menu':
                this.showNotification('Gestión de menú - En desarrollo', 'info');
                break;
            case 'support':
                this.showNotification('Soporte al cliente - En desarrollo', 'info');
                break;
            case 'earnings':
                this.showNotification('Panel de ganancias - En desarrollo', 'info');
                break;
        }
    }

    handleEcokitSelection(e) {
        const item = e.currentTarget.dataset.item;
        this.selectedEcokitItem = item;
        
        // Remover selección anterior
        document.querySelectorAll('.ecokit-item').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Marcar como seleccionado
        e.currentTarget.classList.add('selected');
        
        this.showNotification(`EcoKit seleccionado: ${item}`, 'info');
    }

    handleFrequencySelection(e) {
        const frequency = e.currentTarget.dataset.frequency;
        this.selectedFrequency = frequency;
        
        // Remover selección anterior
        document.querySelectorAll('.frequency-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Marcar como seleccionado
        e.currentTarget.classList.add('selected');
        
        this.showNotification(`Frecuencia seleccionada: ${frequency}`, 'info');
    }

    handleSubmitRequest() {
        if (this.selectedFrequency) {
            this.showNotification('Solicitud enviada exitosamente', 'success');
            this.showScreen('affiliateHome');
        } else {
            this.showNotification('Por favor selecciona una frecuencia', 'error');
        }
    }

    // ===== USUARIOS PREMIUM =====
    handlePremiumAction(e) {
        const action = e.currentTarget.dataset.action;
        
        switch(action) {
            case 'recommendation':
                this.showScreen('chat');
                break;
            case 'search':
                this.showNotification('Búsqueda avanzada - En desarrollo', 'info');
                break;
            case 'order-time':
                this.showNotification('Tiempo de pedido - En desarrollo', 'info');
                break;
        }
    }

    handleUpgrade() {
        const acceptTerms = document.getElementById('acceptPaymentTerms');
        if (acceptTerms && acceptTerms.checked) {
            this.showNotification('¡Plan Premium activado! 👑', 'success');
            this.userType = 'premium';
            this.showScreen('premiumHome');
        } else {
            this.showNotification('Por favor acepta los términos y condiciones', 'error');
        }
    }

    // ===== NAVEGACIÓN GENERAL =====
    handleBackButton(btn) {
        const btnId = btn.id;
        
        switch(btnId) {
            case 'backFromChat':
                this.showScreen('home');
                break;
            case 'backFromMenu':
                this.showScreen('home');
                break;
            case 'backFromOrders':
                this.showScreen('home');
                break;
            case 'backFromRequest':
                this.showScreen('ecokit');
                break;
            case 'backFromPlan':
                this.showScreen('premiumHome');
                break;
            case 'backFromPayment':
                this.showScreen('premiumPlan');
                break;
            case 'backFromRecovery':
                this.showScreen('login');
                break;
            default:
                this.showScreen('home');
        }
    }

    // ===== CHAT CON SISA =====
    addSisaWelcomeMessage() {
        const chatMessages = document.getElementById('chatMessages');
        const welcomeMessage = this.createMessage('sisa', '¡Hola! Soy Sisa, tu asistente de nutrición. ¿En qué puedo ayudarte hoy? Puedes preguntarme sobre dietas, ingredientes saludables o cualquier condición específica. 🥗');
        chatMessages.appendChild(welcomeMessage);
    }

    sendMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();

        if (message) {
            // Agregar mensaje del usuario
            this.addUserMessage(message);
            
            // Limpiar input
            chatInput.value = '';
            
            // Simular respuesta de Sisa
            setTimeout(() => {
                this.addSisaResponse(message);
            }, 1000);
        }
    }

    addUserMessage(message) {
        const chatMessages = document.getElementById('chatMessages');
        const userMessage = this.createMessage('user', message);
        chatMessages.appendChild(userMessage);
        this.scrollChatToBottom();
    }

    addSisaResponse(userMessage) {
        const chatMessages = document.getElementById('chatMessages');
        const response = this.generateSisaResponse(userMessage);
        const sisaMessage = this.createMessage('sisa', response);
        chatMessages.appendChild(sisaMessage);
        this.scrollChatToBottom();
    }

    createMessage(type, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = text;
        return messageDiv;
    }

    generateSisaResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Buscar palabras clave en el mensaje
        for (const [keyword, response] of Object.entries(this.sisaResponses)) {
            if (message.includes(keyword)) {
                return response;
            }
        }
        
        // Respuestas generales si no encuentra palabras clave específicas
        const generalResponses = [
            'Te recomiendo incluir más vegetales de hoja verde en tu dieta. Son ricos en vitaminas y minerales esenciales. 🥬',
            'Para una alimentación balanceada, asegúrate de incluir proteínas magras, carbohidratos complejos y grasas saludables. 🍽️',
            'Beber suficiente agua es fundamental para tu salud. Intenta tomar al menos 8 vasos al día. 💧',
            'Los frutos secos como almendras y nueces son excelentes snacks saludables. Contienen grasas buenas y proteínas. 🥜',
            'Las legumbres como lentejas y garbanzos son una gran fuente de proteína vegetal y fibra. 🌱',
            'Para mejorar tu digestión, incluye probióticos como yogurt griego y vegetales fermentados. 🥒',
            'Los pescados azules como el salmón son ricos en omega-3, excelente para tu corazón y cerebro. 🐟',
            'Las frutas de temporada son la mejor opción. Contienen más nutrientes y sabor. 🍎',
            'Cocinar al vapor o a la plancha preserva mejor los nutrientes de los alimentos. 👨‍🍳',
            'Un desayuno balanceado te dará energía para todo el día. Incluye proteínas, carbohidratos y frutas. 🌅'
        ];
        
        return generalResponses[Math.floor(Math.random() * generalResponses.length)];
    }

    scrollChatToBottom() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // ===== NOTIFICACIONES =====
    showNotification(message, type = 'info') {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Estilos de notificación
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#6366f1',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: '1000',
            fontSize: '14px',
            fontWeight: '500',
            maxWidth: '300px',
            opacity: '0',
            transform: 'translateX(100%)',
            transition: 'all 0.3s ease'
        });
        
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// ===== INICIALIZAR APLICACIÓN =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('📱 Cargando aplicación Vita...');
    
    // Crear instancia de la aplicación
    const vitaApp = new VitaApp();
    
    // Hacer la app globalmente accesible para debugging
    window.vitaApp = vitaApp;
    
    console.log('✅ Aplicación Vita cargada exitosamente');
});
