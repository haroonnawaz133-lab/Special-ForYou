/**
 * Kiran's Thoughtful Space
 * A premium interactive emotional experience
 * Designed & built by Haroon Nawaz
 */

// ============================================
// DOM Elements
// ============================================
const welcomeScreen = document.getElementById('welcomeScreen');
const unlockScreen = document.getElementById('unlockScreen');
const mainContainer = document.getElementById('mainContainer');
const dobInput = document.getElementById('dobInput');
const unlockBtn = document.getElementById('unlockBtn');
const unlockMessage = document.getElementById('unlockMessage');
const welcomeAvatar = document.getElementById('welcomeAvatar');
const mainAvatar = document.getElementById('mainAvatar');
const avatarMouth = document.getElementById('avatarMouth');
const floatingAvatarContainer = document.getElementById('floatingAvatarContainer');
const moodButtons = document.querySelectorAll('.mood-btn');
const moodMessage = document.getElementById('moodMessage');
const thoughtDisplay = document.getElementById('thoughtDisplay');
const generateThoughtBtn = document.getElementById('generateThoughtBtn');
const focusInput = document.getElementById('focusInput');
const saveFocusBtn = document.getElementById('saveFocusBtn');
const savedFocus = document.getElementById('savedFocus');
const dateDisplay = document.getElementById('dateDisplay');
const dailySpark = document.getElementById('dailySpark');
const surpriseBtn = document.getElementById('surpriseBtn');
const effectsCanvas = document.getElementById('effectsCanvas');
const particlesContainer = document.getElementById('particlesContainer');
const body = document.body;

// ============================================
// Constants & Configuration
// ============================================
const KIRAN_DOB = '2005-03-02'; // 2 March 2005
const CORRECT_DOB = '2005-03-02';

// Pre-written thoughtful messages for Kiran
const thoughtfulMessages = [
    "Your presence makes a difference, Kiran.",
    "Today is a fresh page. Write gently.",
    "You are exactly where you need to be.",
    "Small steps forward are still progress.",
    "Your peace is a priority today.",
    "Be gentle with your journey.",
    "You don't have to have all the answers right now.",
    "Your worth isn't measured by productivity.",
    "Rest is not a reward—it's a requirement.",
    "One mindful breath can reset your entire day.",
    "Let go of what doesn't serve your peace.",
    "You are capable of wonderful things.",
    "Trust the timing of your life.",
    "Your kindness matters more than you know.",
    "Growth happens at your own pace.",
    "You're doing better than you think.",
    "Your light makes the world brighter.",
    "Take a moment to appreciate how far you've come.",
    "You deserve your own kindness.",
    "Everything you need is already within you."
];

// Mood configurations
const moods = {
    focus: {
        message: "Let's create space for deep work. Focus on what matters most, Kiran.",
        bgClass: 'mood-focus',
        avatarClass: 'focus',
        icon: '🎯'
    },
    relax: {
        message: "Time to unwind and breathe. Release any tension you're carrying, Kiran.",
        bgClass: 'mood-relax',
        avatarClass: 'relax',
        icon: '🌊'
    },
    reflect: {
        message: "A moment for thoughtful introspection. What feels present for you today?",
        bgClass: 'mood-reflect',
        avatarClass: 'reflect',
        icon: '📖'
    },
    motivated: {
        message: "You have the strength within you. Move forward with confidence, Kiran.",
        bgClass: 'mood-motivated',
        avatarClass: 'motivated',
        icon: '⚡'
    }
};

// ============================================
// Application State
// ============================================
let currentMood = null;
let lastThoughtIndex = -1;
let unlockedToday = false;
let particles = [];
let waves = [];
let effects = [];

// ============================================
// Initialize Application
// ============================================
function init() {
    console.log('🚀 Initializing Kiran\'s Thoughtful Space...');
    
    // Set up canvas
    setupCanvas();
    
    // Create background particles
    createParticles();
    createWaves();
    
    // Set today's date
    updateDateDisplay();
    
    // Check if already unlocked today
    checkDailyUnlock();
    
    // Set up all event listeners
    setupEventListeners();
    
    // Start welcome sequence
    startWelcomeSequence();
}

// ============================================
// Welcome Sequence
// ============================================
function startWelcomeSequence() {
    console.log('✨ Starting welcome sequence...');
    
    // Hide unlock and main screens initially
    unlockScreen.classList.add('hidden');
    mainContainer.classList.add('hidden');
    
    // Make avatar interactive
    makeAvatarInteractive(welcomeAvatar);
    
    // Animate welcome text word by word
    animateWelcomeText();
    
    // After 4 seconds, transition to appropriate screen
    setTimeout(() => {
        welcomeScreen.classList.add('hidden');
        
        if (!unlockedToday) {
            console.log('🔐 Showing unlock screen...');
            setTimeout(() => {
                unlockScreen.classList.remove('hidden');
                animateUnlockScreen();
            }, 500);
        } else {
            console.log('🚀 Direct access - already unlocked today');
            setTimeout(() => {
                mainContainer.classList.remove('hidden');
                animateMainInterface();
                // Check for birthday
                checkBirthday();
            }, 500);
        }
    }, 4000);
}

// ============================================
// Unlock System
// ============================================
function checkDailyUnlock() {
    const today = new Date().toDateString();
    const lastUnlock = localStorage.getItem('kiranLastUnlock');
    const lastUnlockDate = localStorage.getItem('kiranLastUnlockDate');
    
    // Check if unlocked today
    if (lastUnlock === 'true' && lastUnlockDate === today) {
        unlockedToday = true;
        console.log('✅ Already unlocked today');
        
        // Load saved focus
        loadSavedFocus();
    } else {
        console.log('🔄 Need to unlock today');
        unlockedToday = false;
        
        // Clear old unlock data if it's a new day
        if (lastUnlockDate && lastUnlockDate !== today) {
            localStorage.removeItem('kiranLastUnlock');
            localStorage.removeItem('kiranLastUnlockDate');
        }
    }
}

function handleUnlock() {
    const enteredDOB = dobInput.value;
    
    if (!enteredDOB) {
        showError('Please enter a date');
        return;
    }
    
    // Check if entered DOB matches Kiran's DOB
    if (enteredDOB === CORRECT_DOB) {
        unlockSuccess();
    } else {
        unlockFailure();
    }
}

function unlockSuccess() {
    console.log('🎉 Correct DOB entered!');
    
    // Disable input and button
    dobInput.disabled = true;
    unlockBtn.disabled = true;
    
    // Store unlock info
    const today = new Date().toDateString();
    localStorage.setItem('kiranLastUnlock', 'true');
    localStorage.setItem('kiranLastUnlockDate', today);
    
    // Show success message
    unlockMessage.classList.remove('hidden');
    unlockMessage.classList.add('success');
    
    // Play unlock animation
    playUnlockAnimation();
    
    // Transition to main interface after 2 seconds
    setTimeout(() => {
        unlockScreen.classList.add('hidden');
        mainContainer.classList.remove('hidden');
        animateMainInterface();
        
        // Load saved focus
        loadSavedFocus();
        
        // Check for birthday
        checkBirthday();
    }, 2000);
}

function unlockFailure() {
    console.log('❌ Incorrect DOB entered');
    
    // Shake animation
    dobInput.classList.add('error');
    setTimeout(() => {
        dobInput.classList.remove('error');
    }, 400);
    
    // Show error message
    showError('Incorrect date. Hint: 2 March 2005');
    
    // Clear input
    dobInput.value = '';
    dobInput.focus();
}

function showError(message) {
    // Create or update error message
    let errorEl = document.querySelector('.error-message');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'error-message';
        dobInput.parentNode.appendChild(errorEl);
    }
    
    errorEl.textContent = message;
    errorEl.style.color = '#FF6B8B';
    errorEl.style.fontSize = '0.9rem';
    errorEl.style.marginTop = '4px';
    errorEl.style.animation = 'fadeIn 0.3s ease-out';
    
    // Remove error after 3 seconds
    setTimeout(() => {
        errorEl.style.opacity = '0';
        setTimeout(() => {
            if (errorEl.parentNode) {
                errorEl.parentNode.removeChild(errorEl);
            }
        }, 300);
    }, 3000);
}

// ============================================
// Avatar System
// ============================================
function makeAvatarInteractive(avatarElement) {
    if (!avatarElement) return;
    
    // Click interaction
    avatarElement.addEventListener('click', () => {
        avatarElement.style.transform = 'scale(0.9)';
        setTimeout(() => {
            avatarElement.style.transform = '';
        }, 200);
        createParticleEffect(avatarElement.getBoundingClientRect());
    });
    
    // Hover interaction
    avatarElement.addEventListener('mouseenter', () => {
        avatarElement.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    avatarElement.addEventListener('mouseleave', () => {
        avatarElement.style.transform = '';
    });
}

function setAvatarExpression(expression) {
    // Reset all expression classes
    mainAvatar.classList.remove('focus', 'relax', 'reflect', 'motivated', 'smile');
    
    // Add new expression
    if (expression) {
        mainAvatar.classList.add(expression);
    }
}

function animateAvatar() {
    // Gentle floating animation
    gsap.to(mainAvatar, {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

// ============================================
// Mood System
// ============================================
function setMood(moodType) {
    console.log(`🎨 Setting mood: ${moodType}`);
    
    // Reset previous mood
    if (currentMood) {
        body.classList.remove(`mood-${currentMood}`);
        moodButtons.forEach(btn => btn.classList.remove('active'));
    }
    
    // Set new mood
    const mood = moods[moodType];
    if (!mood) return;
    
    currentMood = moodType;
    
    // Update UI
    body.classList.add(mood.bgClass);
    
    // Set active button
    document.querySelector(`[data-mood="${moodType}"]`).classList.add('active');
    
    // Update avatar expression
    setAvatarExpression(mood.avatarClass);
    
    // Show mood message
    moodMessage.innerHTML = `<p>${mood.message}</p>`;
    moodMessage.style.animation = 'none';
    setTimeout(() => {
        moodMessage.style.animation = 'slideIn 0.6s ease-out';
    }, 10);
    
    // Avatar reaction
    mainAvatar.style.transform = 'scale(1.2)';
    setTimeout(() => {
        mainAvatar.style.transform = '';
    }, 300);
    
    // Particle effect
    createMoodParticles(moodType);
}

// ============================================
// Thought Generator
// ============================================
function generateRandomThought() {
    console.log('💭 Generating random thought...');
    
    let randomIndex;
    
    // Ensure we don't show the same thought twice in a row
    do {
        randomIndex = Math.floor(Math.random() * thoughtfulMessages.length);
    } while (randomIndex === lastThoughtIndex && thoughtfulMessages.length > 1);
    
    lastThoughtIndex = randomIndex;
    const thought = thoughtfulMessages[randomIndex];
    
    // Fade out current thought
    thoughtDisplay.style.opacity = '0';
    
    setTimeout(() => {
        thoughtDisplay.innerHTML = `<p>${thought}</p>`;
        thoughtDisplay.style.opacity = '1';
        thoughtDisplay.style.animation = 'fadeIn 0.6s ease-out';
        
        // Avatar reaction
        mainAvatar.classList.add('smile');
        setTimeout(() => {
            mainAvatar.classList.remove('smile');
        }, 1000);
        
        // Particle effect
        createThoughtParticles();
    }, 300);
}

// ============================================
// Daily Focus System
// ============================================
function saveFocus() {
    const focusText = focusInput.value.trim();
    
    if (!focusText) {
        showError('Please enter a focus for today');
        return;
    }
    
    console.log('💾 Saving focus:', focusText);
    
    // Save to localStorage
    const today = new Date().toDateString();
    localStorage.setItem('kiranDailyFocus', focusText);
    localStorage.setItem('kiranFocusDate', today);
    
    // Update display
    savedFocus.innerHTML = `<p>${focusText}</p>`;
    
    // Clear input
    focusInput.value = '';
    
    // Show confirmation
    const originalText = saveFocusBtn.innerHTML;
    saveFocusBtn.innerHTML = '<span class="save-icon">✓</span> Saved!';
    saveFocusBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
    
    setTimeout(() => {
        saveFocusBtn.innerHTML = originalText;
        saveFocusBtn.style.background = 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)';
    }, 2000);
    
    // Avatar reaction
    mainAvatar.style.transform = 'scale(1.15)';
    setTimeout(() => {
        mainAvatar.style.transform = '';
    }, 200);
    
    // Particle effect
    createConfettiEffect();
}

function loadSavedFocus() {
    const savedFocusText = localStorage.getItem('kiranDailyFocus');
    const savedDate = localStorage.getItem('kiranFocusDate');
    const today = new Date().toDateString();
    
    // Only show if saved today
    if (savedFocusText && savedDate === today) {
        savedFocus.innerHTML = `<p>${savedFocusText}</p>`;
        console.log('📝 Loaded saved focus:', savedFocusText);
    } else {
        console.log('📝 No saved focus for today');
    }
}

// ============================================
// Surprise & Micro-Interactions
// ============================================
function triggerDailySpark() {
    console.log('✨ Triggering daily spark...');
    
    // Animation
    dailySpark.style.transform = 'scale(1.3) rotate(180deg)';
    setTimeout(() => {
        dailySpark.style.transform = '';
    }, 600);
    
    // Random spark message
    const sparkMessages = [
        "You're doing great today, Kiran!",
        "Remember to take a deep breath.",
        "Your efforts are noticed and appreciated.",
        "You bring light wherever you go.",
        "Today holds beautiful possibilities.",
        "You are stronger than you know.",
        "This moment is just for you.",
        "Your presence is a gift.",
        "Take pride in how far you've come.",
        "You deserve this moment of peace."
    ];
    
    const randomMessage = sparkMessages[Math.floor(Math.random() * sparkMessages.length)];
    
    // Show message
    moodMessage.innerHTML = `<p>${randomMessage}</p>`;
    moodMessage.style.animation = 'none';
    setTimeout(() => {
        moodMessage.style.animation = 'slideIn 0.6s ease-out';
    }, 10);
    
    // Particle effect
    createSparkParticles();
}

function triggerSurprise() {
    console.log('🎁 Triggering surprise...');
    
    // Animation
    surpriseBtn.style.transform = 'scale(1.4) rotate(360deg)';
    setTimeout(() => {
        surpriseBtn.style.transform = '';
    }, 600);
    
    // Random surprise
    const surprises = [
        { message: "You are amazing, Kiran! 🌟", effect: 'hearts' },
        { message: "Sending good vibes your way! ✨", effect: 'stars' },
        { message: "You deserve all the happiness! 💖", effect: 'confetti' },
        { message: "Today is lucky because you're here! 🍀", effect: 'sparkles' }
    ];
    
    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    
    // Show message
    thoughtDisplay.innerHTML = `<p>${surprise.message}</p>`;
    thoughtDisplay.style.animation = 'none';
    setTimeout(() => {
        thoughtDisplay.style.animation = 'fadeIn 0.6s ease-out';
    }, 10);
    
    // Play effect
    createSurpriseEffect(surprise.effect);
    
    // Avatar reaction
    mainAvatar.classList.add('smile');
    setTimeout(() => {
        mainAvatar.classList.remove('smile');
    }, 1500);
}

// ============================================
// Birthday Check
// ============================================
function checkBirthday() {
    const today = new Date();
    const dob = new Date(KIRAN_DOB);
    
    // Compare month and day only
    if (today.getMonth() === dob.getMonth() && today.getDate() === dob.getDate()) {
        console.log('🎂 Happy Birthday, Kiran!');
        activateBirthdayMode();
        return true;
    }
    return false;
}

function activateBirthdayMode() {
    console.log('🎈 Activating birthday mode!');
    
    // Special message
    moodMessage.innerHTML = `
        <p>🌸 Happy Birthday, Kiran! 🌸<br>
        May your day be as wonderful as you are.</p>
    `;
    
    // Special thought
    thoughtDisplay.innerHTML = `
        <p>On this special day, remember: You are celebrated, you are valued, and you are loved.</p>
    `;
    
    // Avatar expression
    setAvatarExpression('smile');
    
    // Continuous confetti
    startBirthdayConfetti();
    
    // Change background
    body.classList.add('mood-motivated');
    
    // Save birthday memory
    localStorage.setItem('kiranLastBirthday', new Date().getFullYear());
}

// ============================================
// Animation & Effects System
// ============================================
function setupCanvas() {
    const ctx = effectsCanvas.getContext('2d');
    effectsCanvas.width = window.innerWidth;
    effectsCanvas.height = window.innerHeight;
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, effectsCanvas.width, effectsCanvas.height);
        
        // Update and draw effects
        effects.forEach((effect, index) => {
            effect.update();
            effect.draw(ctx);
            
            if (effect.alpha <= 0) {
                effects.splice(index, 1);
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        effectsCanvas.width = window.innerWidth;
        effectsCanvas.height = window.innerHeight;
    });
}

function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.3});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
        particles.push({
            element: particle,
            x: Math.random() * 100,
            y: Math.random() * 100,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: (Math.random() - 0.5) * 0.2,
            size: Math.random() * 4 + 2
        });
    }
    
    // Animate particles
    function animateParticles() {
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            
            // Wrap around edges
            if (p.x < -10) p.x = 110;
            if (p.x > 110) p.x = -10;
            if (p.y < -10) p.y = 110;
            if (p.y > 110) p.y = -10;
            
            p.element.style.left = `${p.x}%`;
            p.element.style.top = `${p.y}%`;
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    animateParticles();
}

function createWaves() {
    for (let i = 0; i < 3; i++) {
        const wave = document.createElement('div');
        wave.className = 'wave';
        wave.style.cssText = `
            position: absolute;
            width: 200%;
            height: 200px;
            background: rgba(255, 255, 255, 0.03);
            border-radius: 40%;
            left: -50%;
            top: ${60 + i * 20}%;
            pointer-events: none;
            animation: waveMove ${15 + i * 5}s linear infinite;
        `;
        wavesContainer.appendChild(wave);
        waves.push(wave);
    }
}

function createParticleEffect(rect) {
    const ctx = effectsCanvas.getContext('2d');
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 15; i++) {
        effects.push(new ParticleEffect(x, y, 'white'));
    }
}

function createMoodParticles(moodType) {
    const colors = {
        focus: ['#4A6FA5', '#166088'],
        relax: ['#7BD3EA', '#A1EEBD'],
        reflect: ['#A594F9', '#624F82'],
        motivated: ['#FF9E68', '#FF6B8B']
    };
    
    const colorSet = colors[moodType] || ['#8B5FBF', '#6C63FF'];
    
    for (let i = 0; i < 20; i++) {
        const x = Math.random() * effectsCanvas.width;
        const y = Math.random() * effectsCanvas.height;
        effects.push(new ParticleEffect(x, y, colorSet[Math.floor(Math.random() * colorSet.length)]));
    }
}

function createThoughtParticles() {
    for (let i = 0; i < 12; i++) {
        const x = thoughtDisplay.getBoundingClientRect().left + thoughtDisplay.offsetWidth / 2;
        const y = thoughtDisplay.getBoundingClientRect().top + thoughtDisplay.offsetHeight / 2;
        effects.push(new ThoughtParticle(x, y));
    }
}

function createSparkParticles() {
    const rect = dailySpark.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 20; i++) {
        effects.push(new SparkParticle(x, y));
    }
}

function createConfettiEffect() {
    for (let i = 0; i < 50; i++) {
        const x = Math.random() * effectsCanvas.width;
        const y = Math.random() * effectsCanvas.height;
        effects.push(new ConfettiParticle(x, y));
    }
}

function createSurpriseEffect(type) {
    const colors = {
        hearts: ['#FF6B8B', '#FF9E68'],
        stars: ['#FFD700', '#FFA500'],
        confetti: ['#8B5FBF', '#6C63FF', '#7BD3EA', '#FF6B8B'],
        sparkles: ['#FFFFFF', '#FFD700']
    };
    
    const effectColors = colors[type] || ['#8B5FBF', '#6C63FF'];
    
    for (let i = 0; i < 30; i++) {
        const x = Math.random() * effectsCanvas.width;
        const y = Math.random() * effectsCanvas.height;
        effects.push(new SpecialEffect(x, y, effectColors, type));
    }
}

function startBirthdayConfetti() {
    // Continuous confetti for birthday
    setInterval(() => {
        for (let i = 0; i < 5; i++) {
            const x = Math.random() * effectsCanvas.width;
            const y = -10;
            effects.push(new ConfettiParticle(x, y));
        }
    }, 300);
    
    // Stop after 30 seconds
    setTimeout(() => {
        clearInterval(birthdayConfettiInterval);
    }, 30000);
}

// ============================================
// Particle Classes
// ============================================
class ParticleEffect {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 2;
        this.speedX = (Math.random() - 0.5) * 4;
        this.speedY = (Math.random() - 0.5) * 4;
        this.color = color;
        this.alpha = 1;
        this.decay = 0.02;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.decay;
        this.size *= 0.98;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class ThoughtParticle extends ParticleEffect {
    constructor(x, y) {
        super(x, y, '#8B5FBF');
        this.speedY = -Math.random() * 3 - 1;
        this.speedX = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 3 + 1;
    }
}

class SparkParticle extends ParticleEffect {
    constructor(x, y) {
        super(x, y, '#FFD700');
        this.speedY = -Math.random() * 4 - 2;
        this.speedX = (Math.random() - 0.5) * 3;
        this.size = Math.random() * 4 + 2;
        this.decay = 0.03;
    }
}

class ConfettiParticle extends ParticleEffect {
    constructor(x, y) {
        const colors = ['#8B5FBF', '#6C63FF', '#FF6B8B', '#7BD3EA', '#FF9E68'];
        super(x, y, colors[Math.floor(Math.random() * colors.length)]);
        this.speedY = Math.random() * 3 + 2;
        this.speedX = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 6 + 3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }
    
    update() {
        super.update();
        this.rotation += this.rotationSpeed;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

class SpecialEffect extends ParticleEffect {
    constructor(x, y, colors, type) {
        super(x, y, colors[Math.floor(Math.random() * colors.length)]);
        this.type = type;
        this.speedY = -Math.random() * 3 - 1;
        this.speedX = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 4 + 2;
        this.rotation = 0;
        this.rotationSpeed = (Math.random() - 0.5) * 0.2;
    }
    
    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        if (this.type === 'hearts') {
            this.drawHeart(ctx);
        } else if (this.type === 'stars') {
            this.drawStar(ctx);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    drawHeart(ctx) {
        ctx.beginPath();
        ctx.moveTo(0, this.size);
        ctx.bezierCurveTo(this.size, this.size * 2, this.size * 2, 0, 0, -this.size);
        ctx.bezierCurveTo(-this.size * 2, 0, -this.size, this.size * 2, 0, this.size);
        ctx.fill();
    }
    
    drawStar(ctx) {
        const spikes = 5;
        const outerRadius = this.size;
        const innerRadius = this.size / 2;
        
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const angle = (Math.PI / spikes) * i;
            ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
        }
        ctx.closePath();
        ctx.fill();
    }
}

// ============================================
// UI Updates
// ============================================
function updateDateDisplay() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateDisplay.textContent = now.toLocaleDateString('en-US', options);
}

function animateWelcomeText() {
    // Animation is handled by CSS, but we can add additional effects
    const words = document.querySelectorAll('.word');
    words.forEach((word, index) => {
        word.addEventListener('animationend', () => {
            if (index === words.length - 1) {
                console.log('✅ Welcome text animation complete');
            }
        });
    });
}

function animateUnlockScreen() {
    // Add subtle animation to unlock screen elements
    gsap.from('.unlock-content', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "back.out(1.7)"
    });
}

function animateMainInterface() {
    // Animate main interface entrance
    gsap.from('.section', {
        duration: 0.6,
        y: 20,
        opacity: 0,
        stagger: 0.1,
        ease: "power2.out"
    });
    
    // Animate floating avatar
    animateAvatar();
}

function playUnlockAnimation() {
    // Add CSS class for unlock animation
    unlockScreen.classList.add('unlocking');
    
    // Remove class after animation completes
    setTimeout(() => {
        unlockScreen.classList.remove('unlocking');
    }, 2000);
}

// ============================================
// Event Listeners Setup
// ============================================
function setupEventListeners() {
    console.log('🔗 Setting up event listeners...');
    
    // Unlock button
    unlockBtn.addEventListener('click', handleUnlock);
    
    // Enter key for unlock
    dobInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUnlock();
        }
    });
    
    // Mood buttons
    moodButtons.forEach(button => {
        button.addEventListener('click', function() {
            const mood = this.dataset.mood;
            setMood(mood);
        });
    });
    
    // Thought generator
    generateThoughtBtn.addEventListener('click', generateRandomThought);
    
    // Save focus
    saveFocusBtn.addEventListener('click', saveFocus);
    focusInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveFocus();
        }
    });
    
    // Daily spark
    dailySpark.addEventListener('click', triggerDailySpark);
    
    // Surprise button
    surpriseBtn.addEventListener('click', triggerSurprise);
    
    // Floating avatar interaction
    floatingAvatarContainer.addEventListener('click', () => {
        mainAvatar.style.transform = 'scale(0.9)';
        setTimeout(() => {
            mainAvatar.style.transform = '';
        }, 200);
        createParticleEffect(mainAvatar.getBoundingClientRect());
    });
    
    // Make main avatar draggable
    makeAvatarDraggable(floatingAvatarContainer);
    
    // Handle window resize
    window.addEventListener('resize', () => {
        effectsCanvas.width = window.innerWidth;
        effectsCanvas.height = window.innerHeight;
    });
}

function makeAvatarDraggable(element) {
    let isDragging = false;
    let offsetX, offsetY;
    
    element.addEventListener('mousedown', startDrag);
    element.addEventListener('touchstart', startDrag);
    
    function startDrag(e) {
        isDragging = true;
        const rect = element.getBoundingClientRect();
        
        if (e.type === 'mousedown') {
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
            document.addEventListener('mousemove', onDrag);
            document.addEventListener('mouseup', stopDrag);
        } else {
            offsetX = e.touches[0].clientX - rect.left;
            offsetY = e.touches[0].clientY - rect.top;
            document.addEventListener('touchmove', onDrag);
            document.addEventListener('touchend', stopDrag);
        }
        
        element.style.cursor = 'grabbing';
    }
    
    function onDrag(e) {
        if (!isDragging) return;
        
        let clientX, clientY;
        if (e.type === 'mousemove') {
            clientX = e.clientX;
            clientY = e.clientY;
        } else {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }
        
        const x = clientX - offsetX;
        const y = clientY - offsetY;
        
        // Keep within viewport bounds
        const maxX = window.innerWidth - element.offsetWidth;
        const maxY = window.innerHeight - element.offsetHeight;
        
        element.style.position = 'fixed';
        element.style.left = `${Math.max(0, Math.min(x, maxX))}px`;
        element.style.top = `${Math.max(0, Math.min(y, maxY))}px`;
        element.style.transition = 'none';
    }
    
    function stopDrag() {
        isDragging = false;
        element.style.cursor = 'pointer';
        element.style.transition = 'var(--transition-smooth)';
        
        document.removeEventListener('mousemove', onDrag);
        document.removeEventListener('mouseup', stopDrag);
        document.removeEventListener('touchmove', onDrag);
        document.removeEventListener('touchend', stopDrag);
    }
}

// ============================================
// Initialize when DOM is ready
// ============================================
document.addEventListener('DOMContentLoaded', init);

// ============================================
// CSS Keyframes for waves
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes waveMove {
        0% { transform: translateX(0) rotate(0deg); }
        100% { transform: translateX(-50%) rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ============================================
// Console greeting
// ============================================
console.log(`
    🌸 Welcome to Kiran's Thoughtful Space 🌸
    
    This space was thoughtfully designed just for Kiran.
    Created with care by Haroon Nawaz.
    
    Features:
    • Personal DOB unlock (once per day)
    • Interactive mood-based avatar
    • Thoughtful message generator
    • Daily focus tracker
    • Surprise interactions
    • Beautiful animations
    
    Enjoy your time in this peaceful space.
`);