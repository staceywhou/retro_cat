// Retro Cat Feeder Application

// State management
let stats = {
    feedCount: 0,
    visitorCount: 0,
    mood: 'hungry'
};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupDragAndDrop();
    setupGuestbook();
    startCatBehavior();
    updateLastModified();
});

// Initialize app and load stats
async function initializeApp() {
    try {
        // Increment visitor count
        await fetch('/api/visit', { method: 'POST' });

        // Load initial stats
        await loadStats();

        // Load guestbook
        await loadGuestbook();

        // Update stats every 10 seconds
        setInterval(loadStats, 10000);
    } catch (error) {
        console.error('Failed to initialize app:', error);
    }
}

// Load statistics from server
async function loadStats() {
    try {
        const response = await fetch('/api/stats');
        const data = await response.json();

        stats = data;

        // Update UI
        document.getElementById('feed-count').textContent = data.feedCount;
        document.getElementById('visitor-count').textContent = data.visitorCount;

        const moodElement = document.getElementById('cat-mood');
        moodElement.textContent = data.mood.toUpperCase();

        // Update mood styling
        if (data.mood === 'happy') {
            moodElement.style.color = '#00FF00';
            moodElement.classList.remove('blink');
        } else {
            moodElement.style.color = '#FF0000';
            moodElement.classList.add('blink');
        }
    } catch (error) {
        console.error('Failed to load stats:', error);
    }
}

// Setup drag and drop for fish feeding
function setupDragAndDrop() {
    const fish = document.getElementById('fish');
    const gameArea = document.querySelector('.game-area');
    const catContainer = document.getElementById('cat-container');

    // Fish drag start
    fish.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'move';
        fish.classList.add('dragging');
        showCatSpeech();
    });

    // Fish drag end
    fish.addEventListener('dragend', () => {
        fish.classList.remove('dragging');
        gameArea.classList.remove('drag-over');
    });

    // Game area drag over
    gameArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        gameArea.classList.add('drag-over');
    });

    // Game area drag leave
    gameArea.addEventListener('dragleave', () => {
        gameArea.classList.remove('drag-over');
    });

    // Cat container drop
    catContainer.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    });

    catContainer.addEventListener('drop', async (e) => {
        e.preventDefault();
        gameArea.classList.remove('drag-over');

        // Feed the cat!
        await feedTheCat();

        // Reset fish position after a moment
        setTimeout(() => {
            resetFish();
        }, 1000);
    });

    // Also allow clicking the fish to feed
    fish.addEventListener('click', async () => {
        await feedTheCat();
        animateFishTowardsCat();
        setTimeout(resetFish, 1000);
    });
}

// Feed the cat
async function feedTheCat() {
    try {
        const response = await fetch('/api/feed', { method: 'POST' });
        const data = await response.json();

        if (data.success) {
            // Update stats
            stats.feedCount = data.feedCount;
            stats.mood = data.mood;

            // Show result
            showFeedResult(data.message);

            // Animate cat
            celebrateCat();

            // Update stats display
            await loadStats();

            // Hide cat speech
            hideCatSpeech();

            // Play video if not already playing (autoplay doesn't work, but we can try)
            const video = document.getElementById('cat-video');
            if (stats.feedCount === 1) {
                // Change to autoplay version on first feed
                video.src = 'https://www.youtube.com/embed/IxX_QHay02M?autoplay=1';
            }
        }
    } catch (error) {
        console.error('Failed to feed cat:', error);
        showFeedResult('Error feeding cat! The internet tubes are clogged!');
    }
}

// Show feed result message
function showFeedResult(message) {
    const resultDiv = document.getElementById('feed-result');
    resultDiv.textContent = message;
    resultDiv.classList.remove('hidden');

    setTimeout(() => {
        resultDiv.classList.add('hidden');
    }, 3000);
}

// Animate fish towards cat
function animateFishTowardsCat() {
    const fish = document.getElementById('fish');
    fish.style.transition = 'transform 0.5s ease-in-out';
    fish.style.transform = 'translateX(-200px) scale(0.5) rotate(360deg)';
}

// Reset fish position
function resetFish() {
    const fish = document.getElementById('fish');
    fish.style.transition = 'transform 0.5s ease-in-out';
    fish.style.transform = 'translateX(0) scale(1) rotate(0deg)';
}

// Celebrate cat feeding
function celebrateCat() {
    const cat = document.getElementById('animated-cat');
    const originalAnimation = cat.style.animation;

    cat.style.animation = 'cat-celebrate 0.5s ease-in-out 3';

    setTimeout(() => {
        cat.style.animation = originalAnimation;
    }, 1500);

    // Add celebration animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cat-celebrate {
            0%, 100% { transform: scale(1) rotate(0deg); }
            25% { transform: scale(1.2) rotate(-15deg); }
            75% { transform: scale(1.2) rotate(15deg); }
        }
    `;
    document.head.appendChild(style);
}

// Show cat speech bubble
function showCatSpeech() {
    const speech = document.getElementById('cat-speech');
    const messages = [
        'FEED ME!',
        'HUNGRY!',
        'FISH PLZ!',
        'NOM NOM?',
        'MEOW!',
        'I WANT FISH!'
    ];

    speech.textContent = messages[Math.floor(Math.random() * messages.length)];
    speech.classList.remove('hidden');
}

// Hide cat speech bubble
function hideCatSpeech() {
    const speech = document.getElementById('cat-speech');
    speech.classList.add('hidden');
}

// Start cat behavior (random speech bubbles)
function startCatBehavior() {
    setInterval(() => {
        if (stats.mood === 'hungry') {
            const random = Math.random();
            if (random < 0.3) {
                showCatSpeech();
                setTimeout(hideCatSpeech, 3000);
            }
        }
    }, 5000);

    // Change cat expression based on mood
    setInterval(() => {
        updateCatExpression();
    }, 2000);
}

// Update cat ASCII art based on mood
function updateCatExpression() {
    const catAscii = document.getElementById('cat-ascii');

    const happyCat = `
   /\\_/\\
  ( ^.^ )
   > ^ <
  /|   |\\
 (_|   |_)`;

    const hungryCat = `
   /\\_/\\
  ( o.o )
   > ^ <
  /|   |\\
 (_|   |_)`;

    const excitedCat = `
   /\\_/\\
  ( *o* )
   > ^ <
  /|   |\\
 (_|   |_)`;

    if (stats.mood === 'happy') {
        const expressions = [happyCat, excitedCat];
        catAscii.textContent = expressions[Math.floor(Math.random() * expressions.length)];
    } else {
        catAscii.textContent = hungryCat;
    }
}

// Setup guestbook
function setupGuestbook() {
    const signButton = document.getElementById('sign-guestbook');
    const nameInput = document.getElementById('guest-name');
    const messageInput = document.getElementById('guest-message');

    signButton.addEventListener('click', async () => {
        const name = nameInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !message) {
            alert('Please enter both your name and a message!');
            return;
        }

        try {
            const response = await fetch('/api/guestbook', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, message })
            });

            const data = await response.json();

            if (data.success) {
                alert('Thanks for signing the guestbook! 🎉');
                nameInput.value = '';
                messageInput.value = '';
                await loadGuestbook();
            }
        } catch (error) {
            console.error('Failed to sign guestbook:', error);
            alert('Failed to sign guestbook. The hamster powering the server is tired!');
        }
    });
}

// Load guestbook entries
async function loadGuestbook() {
    try {
        const response = await fetch('/api/guestbook');
        const entries = await response.json();

        const container = document.getElementById('guestbook-entries');
        container.innerHTML = '';

        if (entries.length === 0) {
            container.innerHTML = '<p style="color: #FFFF00; text-align: center;">No entries yet! Be the first to sign! ✍️</p>';
            return;
        }

        entries.forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'guestbook-entry';

            const date = new Date(entry.timestamp).toLocaleString();

            entryDiv.innerHTML = `
                <div class="entry-name">👤 ${escapeHtml(entry.name)}</div>
                <div class="entry-date">📅 ${date}</div>
                <div class="entry-message">${escapeHtml(entry.message)}</div>
            `;

            container.appendChild(entryDiv);
        });
    } catch (error) {
        console.error('Failed to load guestbook:', error);
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Update last modified date
function updateLastModified() {
    const lastUpdated = document.getElementById('last-updated');
    const now = new Date();
    lastUpdated.textContent = now.toLocaleDateString();
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateKonamiCode();
        konamiCode = [];
    }
});

function activateKonamiCode() {
    alert('🎮 CHEAT CODE ACTIVATED! 🎮\n\nYOU FOUND THE SECRET!\n\nThe cat is now MEGA FED! 🐱✨');

    // Feed the cat 10 times rapidly
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            feedTheCat();
        }, i * 200);
    }

    // Make everything spin
    document.body.style.animation = 'spin 2s ease-in-out';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 2000);

    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}

// Console easter egg
console.log('%c🐱 WELCOME TO THE CAT ZONE! 🐱', 'color: #FF00FF; font-size: 24px; font-weight: bold;');
console.log('%cTry the Konami Code for a surprise!', 'color: #00FFFF; font-size: 16px;');
console.log('%c↑ ↑ ↓ ↓ ← → ← → B A', 'color: #FFFF00; font-size: 14px;');
