// DOM elementleri
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const bgMusic = document.getElementById('bgMusic');
const mainButton = document.getElementById('mainButton');
const flowersContainer = document.getElementById('flowersContainer');
const messageBox = document.getElementById('messageBox');
const messageText = document.getElementById('messageText');
const loading = document.getElementById('loading');

// Canvas boyutlandırma
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Müzik kontrolü
bgMusic.volume = 0.3;

// Sayfa yüklendiğinde müziği başlatmayı dene
window.addEventListener('load', function() {
    bgMusic.play().then(() => {
        console.log('Müzik otomatik başladı');
        musicControl.classList.add('playing');
    }).catch(e => {
        console.log('Autoplay engellendi, kullanıcı etkileşimi bekleniyor');
    });
});

// Tarayıcı autoplay politikası için - ilk tıklamada başlat
let audioStarted = false;
document.addEventListener('click', function initAudio() {
    if (!audioStarted && bgMusic.paused) {
        bgMusic.play().then(() => {
            console.log('Müzik kullanıcı etkileşimiyle başladı');
            musicControl.classList.add('playing');
            audioStarted = true;
        }).catch(e => console.log('Audio play failed:', e));
    }
}, { once: false });

// Yıldızlar oluştur
function createStars() {
    const starCount = 150;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.position = 'fixed';
        star.style.width = '3px';
        star.style.height = '3px';
        star.style.background = '#fff';
        star.style.boxShadow = '0 0 4px #fff';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animation = `twinkle ${Math.random() * 2 + 1}s ease-in-out infinite`;
        star.style.animationDelay = Math.random() * 2 + 's';
        star.style.zIndex = '1';
        star.style.pointerEvents = 'none';
        document.body.appendChild(star);
    }
}

createStars();

// Canvas animasyonu - Ay, bulutlar ve kuşlar
const clouds = [];
const birds = [];

// Bulutlar oluştur
for (let i = 0; i < 12; i++) {
    clouds.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * 250 + 30,
        width: Math.random() * 120 + 60,
        height: 40,
        speed: Math.random() * 0.4 + 0.15
    });
}

// Kuşlar oluştur
for (let i = 0; i < 8; i++) {
    birds.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * 300 + 80,
        speed: Math.random() * 0.7 + 0.4,
        offset: Math.random() * Math.PI * 2
    });
}

function drawMoon() {
    const moonX = canvas.width - 150;
    const moonY = 100;
    const moonRadius = 60;

    ctx.shadowBlur = 50;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
    
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#f4f4f4';
    ctx.fill();
    
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius * 0.7, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.fillStyle = 'rgba(200, 200, 200, 0.4)';
    
    ctx.beginPath();
    ctx.arc(moonX - 20, moonY - 10, 12, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(moonX + 15, moonY + 15, 8, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(moonX - 5, moonY + 10, 6, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(moonX + 10, moonY - 20, 4, 0, Math.PI * 2);
    ctx.fill();
}

function drawClouds() {
    const pixelSize = 10;
    
    clouds.forEach(cloud => {
        cloud.x -= cloud.speed;
        if (cloud.x + cloud.width < 0) {
            cloud.x = canvas.width;
        }

        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        
        const cloudPixels = [
            [0,0,1,1,1,1,1,1,0,0],
            [0,1,1,1,1,1,1,1,1,0],
            [1,1,1,1,1,1,1,1,1,1],
            [1,1,1,1,1,1,1,1,1,1],
            [0,1,1,1,1,1,1,1,1,0]
        ];
        
        cloudPixels.forEach((row, y) => {
            row.forEach((pixel, x) => {
                if (pixel === 1) {
                    ctx.fillRect(
                        Math.floor(cloud.x + x * pixelSize),
                        Math.floor(cloud.y + y * pixelSize),
                        pixelSize,
                        pixelSize
                    );
                }
            });
        });
    });
}

function drawBirds() {
    const pixelSize = 4;
    
    birds.forEach(bird => {
        bird.x -= bird.speed;
        if (bird.x < -30) {
            bird.x = canvas.width + 30;
        }
        
        const birdY = bird.y + Math.sin(Date.now() * 0.001 + bird.offset) * 4;
        
        ctx.fillStyle = '#ffffff';
        
        ctx.fillRect(Math.floor(bird.x - 14), Math.floor(birdY), pixelSize, pixelSize);
        ctx.fillRect(Math.floor(bird.x - 10), Math.floor(birdY + 3), pixelSize, pixelSize);
        ctx.fillRect(Math.floor(bird.x - 6), Math.floor(birdY + 6), pixelSize, pixelSize);
        ctx.fillRect(Math.floor(bird.x - 2), Math.floor(birdY + 9), pixelSize, pixelSize);
        
        ctx.fillRect(Math.floor(bird.x + 2), Math.floor(birdY + 9), pixelSize, pixelSize);
        ctx.fillRect(Math.floor(bird.x + 6), Math.floor(birdY + 6), pixelSize, pixelSize);
        ctx.fillRect(Math.floor(bird.x + 10), Math.floor(birdY + 3), pixelSize, pixelSize);
        ctx.fillRect(Math.floor(bird.x + 14), Math.floor(birdY), pixelSize, pixelSize);
    });
}

function drawGround() {
    const groundHeight = canvas.height * 0.15;
    const groundY = canvas.height - groundHeight;
    
    ctx.fillStyle = '#0a0515';
    ctx.fillRect(0, groundY, canvas.width, groundHeight);
    
    drawFlowerSilhouette(60, groundY, 0.8);
    drawFlowerSilhouette(110, groundY - 15, 1);
    drawFlowerSilhouette(160, groundY + 5, 1.1);
    drawFlowerSilhouette(210, groundY - 10, 0.9);
    drawFlowerSilhouette(260, groundY, 1.2);
    
    drawFlowerSilhouette(canvas.width - 260, groundY + 5, 1);
    drawFlowerSilhouette(canvas.width - 210, groundY - 10, 1.1);
    drawFlowerSilhouette(canvas.width - 160, groundY, 0.9);
    drawFlowerSilhouette(canvas.width - 110, groundY - 15, 1.2);
    drawFlowerSilhouette(canvas.width - 60, groundY + 5, 0.8);
    
    for (let x = 320; x < canvas.width - 320; x += 35) {
        drawGrassSilhouette(x, groundY + Math.random() * 15);
    }
}

function drawFlowerSilhouette(x, y, scale) {
    const pixelSize = 4 * scale;
    
    ctx.fillStyle = '#4a6b3a';
    const stemWidth = 3 * scale;
    const stemHeight = 50 * scale;
    for (let i = 0; i < stemHeight; i += pixelSize) {
        ctx.fillRect(x - stemWidth/2, y + i, stemWidth, pixelSize);
    }
    
    ctx.fillRect(x - 12 * scale, y + 20 * scale, 8 * scale, pixelSize * 2);
    ctx.fillRect(x + 4 * scale, y + 20 * scale, 8 * scale, pixelSize * 2);
    
    const flowerColors = ['#c084c0', '#a86ba8', '#d49cd4', '#b87cb8'];
    const petalSize = 8 * scale;
    
    ctx.fillStyle = flowerColors[0];
    ctx.fillRect(x - petalSize/2, y - petalSize * 2, petalSize, petalSize);
    
    ctx.fillStyle = flowerColors[1];
    ctx.fillRect(x + petalSize, y - petalSize, petalSize, petalSize);
    
    ctx.fillStyle = flowerColors[2];
    ctx.fillRect(x + petalSize, y + petalSize/2, petalSize, petalSize);
    
    ctx.fillStyle = flowerColors[0];
    ctx.fillRect(x - petalSize/2, y + petalSize * 1.5, petalSize, petalSize);
    
    ctx.fillStyle = flowerColors[3];
    ctx.fillRect(x - petalSize * 2, y + petalSize/2, petalSize, petalSize);
    
    ctx.fillStyle = flowerColors[1];
    ctx.fillRect(x - petalSize * 2, y - petalSize, petalSize, petalSize);
    
    ctx.fillStyle = '#f4d03f';
    ctx.fillRect(x - petalSize/2, y - petalSize/2, petalSize, petalSize);
}

function drawGrassSilhouette(x, y) {
    ctx.fillStyle = '#0a0515';
    
    for (let i = 0; i < 7; i++) {
        const offsetX = (i - 3) * 6;
        const height = 30 + Math.random() * 25;
        ctx.fillRect(x + offsetX, y, 2, height);
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMoon();
    drawClouds();
    drawBirds();
    drawGround();
    requestAnimationFrame(animate);
}

animate();

// Twinkle animasyonu CSS'e ekle
const style = document.createElement('style');
style.textContent = `
    @keyframes twinkle {
        0%, 100% {
            opacity: 0.3;
            transform: scale(1);
        }
        50% {
            opacity: 1;
            transform: scale(1.5);
        }
    }
`;
document.head.appendChild(style);

// Ana butona tıklama
mainButton.addEventListener('click', function() {
    mainButton.classList.add('hidden');
    document.querySelector('.top-message').classList.add('hidden');
    loading.classList.add('hidden');
    
    setTimeout(() => {
        createFlowers();
        flowersContainer.classList.add('visible');
    }, 500);
});

// Pixel-art çiçek buketi oluştur - daha büyük ve daha fazla çiçek
function createFlowers() {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.imageRendering = 'pixelated';
    canvas.style.cursor = 'pointer';
    
    const ctx = canvas.getContext('2d');
    const p = 3; // daha küçük pixel = daha büyük çiçekler
    
    let closedFlowerOpened = false;
    
    function drawBouquet() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Çiçek 1 - Sol üst (Pembe-Turuncu)
        drawPixelFlower(ctx, 45, 30, [
            '#e91e63', '#f06292', '#ff6f00', '#ffb74d', '#fff59d'
        ], false, p);
        
        // Çiçek 2 - Sol orta üst (Kırmızı-Turuncu)
        drawPixelFlower(ctx, 60, 25, [
            '#d32f2f', '#f44336', '#ff5722', '#ff9800', '#ffeb3b'
        ], false, p);
        
        // Çiçek 3 - Orta üst (Sarı-Turuncu) - Kapalı (tıklanabilir)
        drawPixelFlower(ctx, 78, 23, [
            '#fbc02d', '#ffeb3b', '#ff9800', '#f57c00', '#fff59d'
        ], !closedFlowerOpened, p);
        
        // Çiçek 4 - Sağ orta üst (Turuncu-Sarı)
        drawPixelFlower(ctx, 95, 27, [
            '#ff6f00', '#ff9800', '#ffa726', '#ffb74d', '#fff59d'
        ], false, p);
        
        // Çiçek 5 - Sağ üst (Pembe-Kırmızı)
        drawPixelFlower(ctx, 110, 33, [
            '#c2185b', '#e91e63', '#f06292', '#ff6f00', '#ffeb3b'
        ], false, p);
        
        // Çiçek 6 - Sol alt (Turuncu-Pembe)
        drawPixelFlower(ctx, 40, 60, [
            '#ff6f00', '#ff9800', '#f06292', '#e91e63', '#fff59d'
        ], false, p);
        
        // Çiçek 7 - Sol orta alt (Kırmızı-Sarı)
        drawPixelFlower(ctx, 58, 65, [
            '#d32f2f', '#f44336', '#ff9800', '#ffc107', '#ffeb3b'
        ], false, p);
        
        // Çiçek 8 - Orta alt (Sarı-Turuncu)
        drawPixelFlower(ctx, 78, 70, [
            '#fbc02d', '#ffeb3b', '#ff9800', '#f57c00', '#e65100'
        ], false, p);
        
        // Çiçek 9 - Sağ orta alt (Pembe-Turuncu)
        drawPixelFlower(ctx, 98, 63, [
            '#e91e63', '#f06292', '#ff6f00', '#ffb74d', '#fff59d'
        ], false, p);
        
        // Çiçek 10 - Sağ alt (Turuncu-Kırmızı)
        drawPixelFlower(ctx, 115, 57, [
            '#ff6f00', '#ff9800', '#f44336', '#d32f2f', '#ffeb3b'
        ], false, p);
        
        // Gövdeler (yeşil)
        drawStems(ctx, p);
        
        // Yapraklar (daha büyük - 3 tane)
        drawLeaf(ctx, 35, 85, p);
        drawLeaf(ctx, 75, 90, p);
        drawLeaf(ctx, 115, 83, p);
    }
    
    function drawPixelFlower(ctx, x, y, colors, closed, p) {
        if (closed) {
            // Kapalı çiçek - tomurcuk (daha büyük)
            // Dış yapraklar - koyu
            ctx.fillStyle = colors[0];
            for (let i = 0; i < 16; i++) {
                for (let j = 0; j < 18; j++) {
                    if ((i === 0 || i === 15) && (j < 4 || j > 13)) continue;
                    if ((j === 0 || j === 17) && (i < 4 || i > 11)) continue;
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // İç kısım - daha açık
            ctx.fillStyle = colors[2];
            for (let i = 4; i < 12; i++) {
                for (let j = 5; j < 13; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Merkez - en açık
            ctx.fillStyle = colors[4];
            for (let i = 6; i < 10; i++) {
                for (let j = 8; j < 11; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
        } else {
            // Açık çiçek - çok daha büyük
            // Dış yapraklar (en koyu) - daha büyük
            ctx.fillStyle = colors[0];
            const outerPetals = [
                // Üst
                {x: 6, y: 0, w: 12, h: 6},
                // Sol
                {x: 0, y: 8, w: 6, h: 12},
                // Sağ
                {x: 18, y: 8, w: 6, h: 12},
                // Alt
                {x: 6, y: 18, w: 12, h: 6}
            ];
            outerPetals.forEach(petal => {
                for (let i = 0; i < petal.w; i++) {
                    for (let j = 0; j < petal.h; j++) {
                        ctx.fillRect((x + petal.x + i) * p, (y + petal.y + j) * p, p, p);
                    }
                }
            });
            
            // Orta yapraklar (orta ton) - daha büyük
            ctx.fillStyle = colors[1];
            const midPetals = [
                {x: 7, y: 4, w: 10, h: 5},
                {x: 4, y: 9, w: 5, h: 10},
                {x: 15, y: 9, w: 5, h: 10},
                {x: 7, y: 15, w: 10, h: 5}
            ];
            midPetals.forEach(petal => {
                for (let i = 0; i < petal.w; i++) {
                    for (let j = 0; j < petal.h; j++) {
                        ctx.fillRect((x + petal.x + i) * p, (y + petal.y + j) * p, p, p);
                    }
                }
            });
            
            // İç yapraklar (açık ton) - daha büyük
            ctx.fillStyle = colors[2];
            for (let i = 8; i < 16; i++) {
                for (let j = 8; j < 16; j++) {
                    if (i < 10 && j < 10) continue;
                    if (i >= 14 && j < 10) continue;
                    if (i < 10 && j >= 14) continue;
                    if (i >= 14 && j >= 14) continue;
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Merkez dış (turuncu/sarı) - daha büyük
            ctx.fillStyle = colors[3];
            for (let i = 9; i < 15; i++) {
                for (let j = 9; j < 15; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Merkez iç (sarı) - daha büyük
            ctx.fillStyle = colors[4];
            for (let i = 10; i < 14; i++) {
                for (let j = 10; j < 14; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
        }
    }
    
    function drawStems(ctx, p) {
        // Gövdeler - yeşil tonları (10 tane)
        const stems = [
            {x: 55, y: 50, h: 55, color: '#4caf50'},
            {x: 70, y: 43, h: 62, color: '#66bb6a'},
            {x: 88, y: 41, h: 64, color: '#4caf50'},
            {x: 105, y: 45, h: 60, color: '#388e3c'},
            {x: 120, y: 51, h: 54, color: '#66bb6a'},
            {x: 50, y: 80, h: 35, color: '#388e3c'},
            {x: 68, y: 85, h: 30, color: '#66bb6a'},
            {x: 88, y: 90, h: 25, color: '#4caf50'},
            {x: 108, y: 83, h: 32, color: '#388e3c'},
            {x: 125, y: 77, h: 38, color: '#66bb6a'}
        ];
        
        stems.forEach(stem => {
            // Ana gövde
            ctx.fillStyle = stem.color;
            for (let i = 0; i < stem.h; i++) {
                ctx.fillRect(stem.x * p, (stem.y + i) * p, p * 4, p);
            }
            
            // Koyu gölge
            ctx.fillStyle = '#2e7d32';
            for (let i = 0; i < stem.h; i++) {
                ctx.fillRect(stem.x * p, (stem.y + i) * p, p, p);
            }
        });
    }
    
    function drawLeaf(ctx, x, y, p) {
        // Büyük yaprak - yeşil (daha büyük)
        ctx.fillStyle = '#66bb6a';
        
        // Yaprak şekli - daha büyük
        const leafPixels = [
            [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
            [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
            [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
            [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
            [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
            [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
            [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0]
        ];
        
        leafPixels.forEach((row, j) => {
            row.forEach((pixel, i) => {
                if (pixel === 1) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            });
        });
        
        // Açık yeşil detay - daha büyük
        ctx.fillStyle = '#81c784';
        for (let i = 5; i < 10; i++) {
            for (let j = 3; j < 8; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Koyu yeşil damar - daha büyük
        ctx.fillStyle = '#388e3c';
        for (let i = 0; i < 11; i++) {
            ctx.fillRect((x + 7) * p, (y + i) * p, p, p);
        }
    }
    
    drawBouquet();
    
    canvas.addEventListener('click', function(e) {
        if (closedFlowerOpened) return;
        
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const clickX = (e.clientX - rect.left) * scaleX;
        const clickY = (e.clientY - rect.top) * scaleY;
        
        // Kapalı çiçek pozisyonu (çiçek 3)
        const flowerX = 78 * p;
        const flowerY = 23 * p;
        const flowerSize = 24 * p;
        
        if (clickX >= flowerX && clickX <= flowerX + flowerSize &&
            clickY >= flowerY && clickY <= flowerY + flowerSize) {
            closedFlowerOpened = true;
            drawBouquet();
            
            setTimeout(() => {
                showMessage();
            }, 500);
        }
    });
    
    flowersContainer.appendChild(canvas);
}

// Mesajı kelime kelime göster
function showMessage() {
    const fullText = "Benimkisi özgürlüğe adanmış bi' ömür\nVe bazıları özgürlüğü bi' çift gözle görür";
    const words = fullText.split(' ');
    let currentIndex = 0;
    
    messageBox.classList.add('visible');
    messageText.textContent = '';
    
    const interval = setInterval(() => {
        if (currentIndex < words.length) {
            if (messageText.textContent) {
                messageText.textContent += ' ';
            }
            
            if (words[currentIndex].includes('\n')) {
                const parts = words[currentIndex].split('\n');
                messageText.textContent += parts[0];
                messageText.innerHTML = messageText.textContent + '<br>' + parts[1];
            } else {
                messageText.textContent += words[currentIndex];
            }
            
            currentIndex++;
        } else {
            clearInterval(interval);
            
            // Mesaj bittikten sonra pixel adamı göster
            setTimeout(() => {
                startPixelManAnimation();
            }, 1500);
        }
    }, 300);
}

// Pixel adam animasyonu
function startPixelManAnimation() {
    // Çiçekleri ve mesajı gizle
    flowersContainer.style.opacity = '0';
    messageBox.style.opacity = '0';
    
    setTimeout(() => {
        flowersContainer.style.display = 'none';
        messageBox.style.display = 'none';
        
        // Pixel adam container'ı oluştur
        const pixelManContainer = document.createElement('div');
        pixelManContainer.id = 'pixelManContainer';
        pixelManContainer.style.position = 'fixed';
        pixelManContainer.style.bottom = '15%';
        pixelManContainer.style.right = '-200px';
        pixelManContainer.style.zIndex = '50';
        document.body.appendChild(pixelManContainer);
        
        // Canvas oluştur - daha büyük
        const manCanvas = document.createElement('canvas');
        manCanvas.width = 800;
        manCanvas.height = 400;
        manCanvas.style.imageRendering = 'pixelated';
        pixelManContainer.appendChild(manCanvas);
        
        const ctx = manCanvas.getContext('2d');
        
        let position = -200;
        let walkCycle = 0;
        let heartBeat = 0;
        
        function drawPixelMan(x, y, legOffset) {
            ctx.clearRect(0, 0, manCanvas.width, manCanvas.height);
            
            const p = 6; // pixel boyutu
            
            // Önce bayrak direği ve bayrağı çiz
            // Bayrak direği - sağ tarafta, arkada
            ctx.fillStyle = '#5c4033';
            for (let i = 12; i < 15; i++) {
                for (let j = -25; j < 15; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Poster/Bayrak - sağ tarafta, daha aşağıda
            const posterWidth = 70;
            const posterHeight = 35;
            const posterX = x + 15;
            const posterY = y - 25;
            
            // Poster gölgesi/kenar - koyu
            ctx.fillStyle = '#8b7355';
            for (let i = 0; i < posterWidth; i++) {
                for (let j = 0; j < posterHeight; j++) {
                    if (i === 0 || i === posterWidth - 1 || j === 0 || j === posterHeight - 1) {
                        ctx.fillRect((posterX + i) * p, (posterY + j) * p, p, p);
                    }
                }
            }
            
            // Poster ana renk - eskimiş sarı/bej
            ctx.fillStyle = '#d4c5a9';
            for (let i = 1; i < posterWidth - 1; i++) {
                for (let j = 1; j < posterHeight - 1; j++) {
                    ctx.fillRect((posterX + i) * p, (posterY + j) * p, p, p);
                }
            }
            
            // Poster üzerinde lekeler (eskimiş efekti)
            ctx.fillStyle = '#b8a88a';
            ctx.fillRect((posterX + 5) * p, (posterY + 3) * p, p * 4, p * 3);
            ctx.fillRect((posterX + 40) * p, (posterY + 5) * p, p * 3, p * 2);
            ctx.fillRect((posterX + 25) * p, (posterY + 28) * p, p * 5, p * 3);
            ctx.fillRect((posterX + 60) * p, (posterY + 20) * p, p * 3, p * 4);
            
            // Sonra adamı çiz
            // Baş
            ctx.fillStyle = '#ffdbac';
            for (let i = 0; i < 12; i++) {
                for (let j = 0; j < 12; j++) {
                    if ((i === 0 || i === 11) && (j < 2 || j > 9)) continue;
                    if ((j === 0 || j === 11) && (i < 2 || i > 9)) continue;
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Saç - siyah
            ctx.fillStyle = '#000000';
            for (let i = 2; i < 10; i++) {
                for (let j = 0; j < 4; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Kalp gözler - büyüyüp küçülme animasyonu
            const heartSize = 1 + Math.sin(heartBeat) * 0.3;
            const heartColor = '#ff1744';
            
            // Sol kalp göz
            drawHeart(ctx, (x + 3) * p, (y + 5) * p, heartSize, heartColor);
            
            // Sağ kalp göz
            drawHeart(ctx, (x + 7) * p, (y + 5) * p, heartSize, heartColor);
            
            // Gülümseme
            ctx.fillStyle = '#3d2942';
            ctx.fillRect((x + 4) * p, (y + 9) * p, p, p);
            ctx.fillRect((x + 5) * p, (y + 9) * p, p, p);
            ctx.fillRect((x + 6) * p, (y + 9) * p, p, p);
            ctx.fillRect((x + 7) * p, (y + 9) * p, p, p);
            
            // Vücut - pembe tişört
            ctx.fillStyle = '#e91e63';
            for (let i = 2; i < 10; i++) {
                for (let j = 12; j < 24; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Sol kol - ten rengi
            ctx.fillStyle = '#ffdbac';
            for (let i = -4; i < 2; i++) {
                for (let j = 14; j < 17; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Sağ kol - ten rengi, direği tutuyor (arkaya uzanıyor)
            ctx.fillStyle = '#ffdbac';
            for (let i = 10; i < 16; i++) {
                for (let j = 14; j < 17; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Pantolon - koyu mor
            ctx.fillStyle = '#1a0a2e';
            for (let i = 2; i < 10; i++) {
                for (let j = 24; j < 30; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Bacaklar - yürüme animasyonu
            ctx.fillStyle = '#ffdbac';
            
            // Sol bacak
            for (let i = 2; i < 5; i++) {
                for (let j = 30; j < 38 + legOffset; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Sağ bacak
            for (let i = 7; i < 10; i++) {
                for (let j = 30; j < 38 - legOffset; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // Ayakkabılar - koyu mor
            ctx.fillStyle = '#3d2942';
            // Sol ayakkabı
            for (let i = 1; i < 6; i++) {
                for (let j = 38 + legOffset; j < 40 + legOffset; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            // Sağ ayakkabı
            for (let i = 6; i < 11; i++) {
                for (let j = 38 - legOffset; j < 40 - legOffset; j++) {
                    ctx.fillRect((x + i) * p, (y + j) * p, p, p);
                }
            }
            
            // EN SON YAZILARI ÇİZ - EN ÜSTTE OLSUN
            // Poster üzerinde yazı - koyu kırmızı, kalın
            ctx.fillStyle = '#b71c1c';
            ctx.font = 'bold 16px "Press Start 2P"';
            ctx.imageSmoothingEnabled = false;
            
            // Yazıyı bayrağın tam ortasına yerleştir
            const text1 = 'Hasreti cok';
            const text2 = 'seviyorum';
            const textX = (posterX + 14) * p;
            const textY = (posterY + 13) * p;
            
            // Her frame'de yazıyı çiz - EN ÜSTTE, gölgeli
            // Gölge
            ctx.fillStyle = '#000000';
            ctx.fillText(text1, textX + 2, textY + 2);
            ctx.fillText(text2, textX + 12, textY + 32);
            
            // Asıl yazı
            ctx.fillStyle = '#b71c1c';
            ctx.fillText(text1, textX, textY);
            ctx.fillText(text2, textX + 10, textY + 30);
        }
        
        function drawPixelText(ctx, text, x, y, pixelSize) {
            // Basit pixel font - her harf için
            ctx.fillStyle = '#3d2942';
            
            // Daha küçük font kullan
            ctx.font = '8px "Press Start 2P"';
            ctx.imageSmoothingEnabled = false;
            
            // Metni çiz
            ctx.fillText(text, x, y + pixelSize * 4);
        }
        
        function drawHeart(ctx, x, y, scale, color) {
            const p = 6 * scale;
            ctx.fillStyle = color;
            
            // Kalp şekli - pixel art
            const heartPixels = [
                [0,1,1,0,1,1,0],
                [1,1,1,1,1,1,1],
                [1,1,1,1,1,1,1],
                [0,1,1,1,1,1,0],
                [0,0,1,1,1,0,0],
                [0,0,0,1,0,0,0]
            ];
            
            heartPixels.forEach((row, j) => {
                row.forEach((pixel, i) => {
                    if (pixel === 1) {
                        ctx.fillRect(x + i * p, y + j * p, p, p);
                    }
                });
            });
        }
        
        function animate() {
            position += 1.5; // Hızlandırıldı (0.8'den 1.5'e)
            walkCycle += 0.08;
            heartBeat += 0.1;
            
            const legOffset = Math.sin(walkCycle) * 2;
            
            pixelManContainer.style.right = position + 'px';
            
            drawPixelMan(50, 20, legOffset);
            
            if (position < window.innerWidth + 200) {
                requestAnimationFrame(animate);
            } else {
                // Karakter tam ekrandan çıktı, hemen seçim kutularını göster
                setTimeout(() => {
                    showChoiceBoxes();
                }, 100);
            }
        }
        
        animate();
    }, 500);
}

// Seçim kutularını göster
function showChoiceBoxes() {
    const choiceContainer = document.createElement('div');
    choiceContainer.id = 'choiceContainer';
    choiceContainer.style.position = 'fixed';
    choiceContainer.style.top = '30%';
    choiceContainer.style.left = '50%';
    choiceContainer.style.transform = 'translate(-50%, -50%)';
    choiceContainer.style.display = 'flex';
    choiceContainer.style.gap = '80px';
    choiceContainer.style.zIndex = '100';
    document.body.appendChild(choiceContainer);
    
    // Sol kutu - "Seninleyken ben"
    const leftBox = document.createElement('div');
    leftBox.className = 'choice-box';
    leftBox.id = 'leftBox';
    leftBox.innerHTML = '<p style="margin:0">Seninleyken<br>ben</p>';
    leftBox.style.background = 'linear-gradient(to bottom, #e91e63 0%, #c2185b 100%)';
    leftBox.style.border = '4px solid #fff';
    leftBox.style.padding = '30px 40px';
    leftBox.style.cursor = 'pointer';
    leftBox.style.fontFamily = '"Press Start 2P", cursive';
    leftBox.style.fontSize = '16px';
    leftBox.style.color = '#fff';
    leftBox.style.textAlign = 'center';
    leftBox.style.textShadow = '3px 3px 0 rgba(0, 0, 0, 0.8)';
    leftBox.style.transition = 'all 0.3s ease';
    leftBox.style.imageRendering = 'pixelated';
    leftBox.style.lineHeight = '1.8';
    
    // Sağ kutu - "Sensiz ben"
    const rightBox = document.createElement('div');
    rightBox.className = 'choice-box';
    rightBox.id = 'rightBox';
    rightBox.innerHTML = '<p style="margin:0">Sensiz<br>ben</p>';
    rightBox.style.background = 'linear-gradient(to bottom, #1a0a2e 0%, #0a0515 100%)';
    rightBox.style.border = '4px solid #fff';
    rightBox.style.padding = '30px 40px';
    rightBox.style.cursor = 'pointer';
    rightBox.style.fontFamily = '"Press Start 2P", cursive';
    rightBox.style.fontSize = '16px';
    rightBox.style.color = '#fff';
    rightBox.style.textAlign = 'center';
    rightBox.style.textShadow = '3px 3px 0 rgba(0, 0, 0, 0.8)';
    rightBox.style.transition = 'all 0.3s ease';
    rightBox.style.imageRendering = 'pixelated';
    rightBox.style.lineHeight = '1.8';
    
    // Hover efektleri
    leftBox.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 0 20px rgba(233, 30, 99, 0.8)';
    });
    leftBox.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
    
    rightBox.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.5)';
    });
    rightBox.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
    
    // Tıklama olayları
    let firstChoice = null;
    
    leftBox.addEventListener('click', function() {
        if (firstChoice === null) {
            // İlk seçim: Seninleyken ben
            firstChoice = 'left';
            this.style.display = 'none';
            showHappyCharacter();
        } else if (firstChoice === 'right') {
            // İkinci seçim: Sensiz ben sonrası Seninleyken ben
            this.style.display = 'none';
            choiceContainer.remove();
            const sadContainer = document.getElementById('sadContainer');
            if (sadContainer) sadContainer.remove();
            showHappyCharacter();
        }
    });
    
    rightBox.addEventListener('click', function() {
        if (firstChoice === null) {
            // İlk seçim: Sensiz ben
            firstChoice = 'right';
            this.style.display = 'none';
            showSadCharacter();
        } else if (firstChoice === 'left') {
            // İkinci seçim: Seninleyken ben sonrası Sensiz ben
            this.style.display = 'none';
            choiceContainer.remove();
            const happyContainer = document.getElementById('happyContainer');
            if (happyContainer) happyContainer.remove();
            showSadCharacter();
        }
    });
    
    choiceContainer.appendChild(leftBox);
    choiceContainer.appendChild(rightBox);
}

// Mutlu karakter - kalp gözler ve zıplama
function showHappyCharacter() {
    const happyContainer = document.createElement('div');
    happyContainer.id = 'happyContainer';
    happyContainer.style.position = 'fixed';
    happyContainer.style.bottom = '15%';
    happyContainer.style.left = '50%';
    happyContainer.style.transform = 'translateX(-50%)';
    happyContainer.style.zIndex = '50';
    document.body.appendChild(happyContainer);
    
    const happyCanvas = document.createElement('canvas');
    happyCanvas.width = 200;
    happyCanvas.height = 350; // Yükseklik artırıldı (300'den 350'ye)
    happyCanvas.style.imageRendering = 'pixelated';
    happyContainer.appendChild(happyCanvas);
    
    const ctx = happyCanvas.getContext('2d');
    const p = 6;
    
    let jumpOffset = 0;
    let jumpSpeed = 0.05; // Daha da yavaşlatıldı (0.08'den 0.05'e)
    let heartBeat = 0;
    
    function drawHeart(ctx, x, y, scale, color) {
        const p = 6 * scale;
        ctx.fillStyle = color;
        
        const heartPixels = [
            [0,1,1,0,1,1,0],
            [1,1,1,1,1,1,1],
            [1,1,1,1,1,1,1],
            [0,1,1,1,1,1,0],
            [0,0,1,1,1,0,0],
            [0,0,0,1,0,0,0]
        ];
        
        heartPixels.forEach((row, j) => {
            row.forEach((pixel, i) => {
                if (pixel === 1) {
                    ctx.fillRect(x + i * p, y + j * p, p, p);
                }
            });
        });
    }
    
    function drawHappyMan(x, y, jump) {
        ctx.clearRect(0, 0, happyCanvas.width, happyCanvas.height);
        
        const yPos = y - Math.abs(Math.sin(jump) * 20); // Zıplama yüksekliği azaltıldı (30'dan 20'ye)
        
        // Baş
        ctx.fillStyle = '#ffdbac';
        for (let i = 0; i < 12; i++) {
            for (let j = 0; j < 12; j++) {
                if ((i === 0 || i === 11) && (j < 2 || j > 9)) continue;
                if ((j === 0 || j === 11) && (i < 2 || i > 9)) continue;
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Saç - siyah
        ctx.fillStyle = '#000000';
        for (let i = 2; i < 10; i++) {
            for (let j = 0; j < 4; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Kalp gözler - büyük
        const heartSize = 1.2 + Math.sin(heartBeat) * 0.2;
        drawHeart(ctx, (x + 3) * p, (yPos + 5) * p, heartSize, '#ff1744');
        drawHeart(ctx, (x + 7) * p, (yPos + 5) * p, heartSize, '#ff1744');
        
        // Büyük gülümseme
        ctx.fillStyle = '#000000';
        for (let i = 3; i < 9; i++) {
            ctx.fillRect((x + i) * p, (yPos + 9) * p, p, p);
        }
        
        // Vücut
        ctx.fillStyle = '#e91e63';
        for (let i = 2; i < 10; i++) {
            for (let j = 12; j < 24; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Kollar - yukarı kaldırılmış
        ctx.fillStyle = '#ffdbac';
        for (let i = -2; i < 2; i++) {
            for (let j = 8; j < 14; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        for (let i = 10; i < 14; i++) {
            for (let j = 8; j < 14; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Pantolon
        ctx.fillStyle = '#1a0a2e';
        for (let i = 2; i < 10; i++) {
            for (let j = 24; j < 30; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Bacaklar
        ctx.fillStyle = '#ffdbac';
        for (let i = 2; i < 5; i++) {
            for (let j = 30; j < 38; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        for (let i = 7; i < 10; i++) {
            for (let j = 30; j < 38; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Ayakkabılar
        ctx.fillStyle = '#3d2942';
        for (let i = 1; i < 6; i++) {
            for (let j = 38; j < 40; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
        for (let i = 6; i < 11; i++) {
            for (let j = 38; j < 40; j++) {
                ctx.fillRect((x + i) * p, (yPos + j) * p, p, p);
            }
        }
    }
    
    function animateHappy() {
        jumpOffset += jumpSpeed;
        heartBeat += 0.15;
        drawHappyMan(8, 20, jumpOffset);
        requestAnimationFrame(animateHappy);
    }
    
    animateHappy();
    
    // 3 saniye sonra karakteri gizle ve mektup göster
    setTimeout(() => {
        happyContainer.style.opacity = '0';
        happyContainer.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            happyContainer.remove();
            showLetterNotification();
        }, 500);
    }, 3000);
}

// Üzgün karakter - ağlama
function showSadCharacter() {
    const sadContainer = document.createElement('div');
    sadContainer.id = 'sadContainer';
    sadContainer.style.position = 'fixed';
    sadContainer.style.bottom = '20%';
    sadContainer.style.left = '50%';
    sadContainer.style.transform = 'translateX(-50%)';
    sadContainer.style.zIndex = '50';
    document.body.appendChild(sadContainer);
    
    const sadCanvas = document.createElement('canvas');
    sadCanvas.width = 200;
    sadCanvas.height = 300;
    sadCanvas.style.imageRendering = 'pixelated';
    sadContainer.appendChild(sadCanvas);
    
    const ctx = sadCanvas.getContext('2d');
    const p = 6;
    
    let tearDrop = 0;
    
    function drawSadMan(x, y) {
        ctx.clearRect(0, 0, sadCanvas.width, sadCanvas.height);
        
        // Baş
        ctx.fillStyle = '#ffdbac';
        for (let i = 0; i < 12; i++) {
            for (let j = 0; j < 12; j++) {
                if ((i === 0 || i === 11) && (j < 2 || j > 9)) continue;
                if ((j === 0 || j === 11) && (i < 2 || i > 9)) continue;
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Saç - siyah
        ctx.fillStyle = '#000000';
        for (let i = 2; i < 10; i++) {
            for (let j = 0; j < 4; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Kapalı gözler (X şeklinde)
        ctx.fillStyle = '#000000';
        ctx.fillRect((x + 3) * p, (y + 5) * p, p, p);
        ctx.fillRect((x + 4) * p, (y + 6) * p, p, p);
        ctx.fillRect((x + 5) * p, (y + 5) * p, p, p);
        ctx.fillRect((x + 3) * p, (y + 7) * p, p, p);
        ctx.fillRect((x + 5) * p, (y + 7) * p, p, p);
        
        ctx.fillRect((x + 7) * p, (y + 5) * p, p, p);
        ctx.fillRect((x + 8) * p, (y + 6) * p, p, p);
        ctx.fillRect((x + 9) * p, (y + 5) * p, p, p);
        ctx.fillRect((x + 7) * p, (y + 7) * p, p, p);
        ctx.fillRect((x + 9) * p, (y + 7) * p, p, p);
        
        // Gözyaşları
        ctx.fillStyle = '#4dd0e1';
        const tear1Y = (y + 8) * p + (tearDrop % 20) * 3;
        const tear2Y = (y + 8) * p + ((tearDrop + 5) % 20) * 3;
        ctx.fillRect((x + 4) * p, tear1Y, p, p * 2);
        ctx.fillRect((x + 8) * p, tear2Y, p, p * 2);
        
        // Üzgün ağız
        ctx.fillStyle = '#000000';
        for (let i = 4; i < 8; i++) {
            ctx.fillRect((x + i) * p, (y + 10) * p, p, p);
        }
        ctx.fillRect((x + 3) * p, (y + 9) * p, p, p);
        ctx.fillRect((x + 8) * p, (y + 9) * p, p, p);
        
        // Vücut
        ctx.fillStyle = '#e91e63';
        for (let i = 2; i < 10; i++) {
            for (let j = 12; j < 24; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Kollar - aşağı
        ctx.fillStyle = '#ffdbac';
        for (let i = -4; i < 2; i++) {
            for (let j = 14; j < 17; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        for (let i = 10; i < 16; i++) {
            for (let j = 14; j < 17; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Pantolon
        ctx.fillStyle = '#1a0a2e';
        for (let i = 2; i < 10; i++) {
            for (let j = 24; j < 30; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Bacaklar
        ctx.fillStyle = '#ffdbac';
        for (let i = 2; i < 5; i++) {
            for (let j = 30; j < 38; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        for (let i = 7; i < 10; i++) {
            for (let j = 30; j < 38; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        
        // Ayakkabılar
        ctx.fillStyle = '#3d2942';
        for (let i = 1; i < 6; i++) {
            for (let j = 38; j < 40; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
        for (let i = 6; i < 11; i++) {
            for (let j = 38; j < 40; j++) {
                ctx.fillRect((x + i) * p, (y + j) * p, p, p);
            }
        }
    }
    
    function animateSad() {
        tearDrop += 0.5;
        drawSadMan(8, 20);
        requestAnimationFrame(animateSad);
    }
    
    animateSad();
    
    // 3 saniye sonra karakteri gizle ve mektup göster
    setTimeout(() => {
        sadContainer.style.opacity = '0';
        sadContainer.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            sadContainer.remove();
            showLetterNotification();
        }, 500);
    }, 3000);
}

// Mektup bildirimi - sadece bir kez göster
let letterShown = false;

function showLetterNotification() {
    if (letterShown) return; // Zaten gösterildiyse çık
    letterShown = true;
    
    const letterContainer = document.createElement('div');
    letterContainer.id = 'letterContainer';
    letterContainer.style.position = 'fixed';
    letterContainer.style.top = '20%';
    letterContainer.style.right = '30px';
    letterContainer.style.zIndex = '200';
    letterContainer.style.cursor = 'pointer';
    letterContainer.style.transition = 'all 0.3s ease';
    document.body.appendChild(letterContainer);
    
    const letterCanvas = document.createElement('canvas');
    letterCanvas.width = 150; // Küçültüldü (200'den 150'ye)
    letterCanvas.height = 180; // Küçültüldü (250'den 180'ye)
    letterCanvas.style.imageRendering = 'pixelated';
    letterContainer.appendChild(letterCanvas);
    
    const ctx = letterCanvas.getContext('2d');
    const p = 3; // Pixel boyutu küçültüldü (4'ten 3'e)
    
    let bounce = 0;
    let isOpen = false;
    
    function drawLetter(y) {
        ctx.clearRect(0, 0, letterCanvas.width, letterCanvas.height);
        
        const yPos = y + Math.sin(bounce) * 5;
        
        // Zarf - beyaz
        ctx.fillStyle = '#f5f5f5';
        for (let i = 5; i < 45; i++) {
            for (let j = 0; j < 30; j++) {
                if (j < 15 && (i < 10 || i > 39)) continue;
                ctx.fillRect((i) * p, (yPos + j) * p, p, p);
            }
        }
        
        // Zarf kenarları - koyu
        ctx.fillStyle = '#bdbdbd';
        for (let i = 5; i < 45; i++) {
            ctx.fillRect(i * p, yPos * p, p, p);
            ctx.fillRect(i * p, (yPos + 29) * p, p, p);
        }
        for (let j = 0; j < 30; j++) {
            ctx.fillRect(5 * p, (yPos + j) * p, p, p);
            ctx.fillRect(44 * p, (yPos + j) * p, p, p);
        }
        
        // Zarf kapağı - üçgen
        ctx.fillStyle = '#e0e0e0';
        for (let i = 0; i < 20; i++) {
            for (let j = 0; j < i; j++) {
                ctx.fillRect((15 + j) * p, (yPos + i) * p, p, p);
                ctx.fillRect((34 - j) * p, (yPos + i) * p, p, p);
            }
        }
        
        // Kırmızı mühür
        ctx.fillStyle = '#d32f2f';
        for (let i = 20; i < 30; i++) {
            for (let j = 18; j < 25; j++) {
                if ((i - 25) * (i - 25) + (j - 21.5) * (j - 21.5) < 16) {
                    ctx.fillRect(i * p, (yPos + j) * p, p, p);
                }
            }
        }
        
        // Kalp mühür içinde
        ctx.fillStyle = '#ffffff';
        const heartPixels = [
            [0,1,0,1,0],
            [1,1,1,1,1],
            [0,1,1,1,0],
            [0,0,1,0,0]
        ];
        heartPixels.forEach((row, j) => {
            row.forEach((pixel, i) => {
                if (pixel === 1) {
                    ctx.fillRect((23 + i) * p, (yPos + 19 + j) * p, p, p);
                }
            });
        });
        
        // Metin - "Bir mesajınız var" - kırmızı
        ctx.fillStyle = '#d32f2f';
        ctx.font = 'bold 8px "Press Start 2P"';
        ctx.fillText('Bir', 15 * p, (yPos + 38) * p);
        ctx.fillText('mesajiniz', 10 * p, (yPos + 43) * p);
        ctx.fillText('var', 18 * p, (yPos + 48) * p);
    }
    
    function animateLetter() {
        if (!isOpen) {
            bounce += 0.05;
            drawLetter(5);
            requestAnimationFrame(animateLetter);
        }
    }
    
    animateLetter();
    
    // Hover efekti
    letterContainer.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    letterContainer.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Tıklama - mektubu aç
    letterContainer.addEventListener('click', function() {
        isOpen = true;
        this.style.display = 'none';
        showLetterContent();
    });
}

// Mektup içeriği
function showLetterContent() {
    const contentContainer = document.createElement('div');
    contentContainer.id = 'letterContent';
    contentContainer.style.position = 'fixed';
    contentContainer.style.top = '50%';
    contentContainer.style.left = '50%';
    contentContainer.style.transform = 'translate(-50%, -50%)';
    contentContainer.style.zIndex = '300';
    contentContainer.style.background = 'linear-gradient(to bottom, #f5e6d3 0%, #e8d5c4 100%)';
    contentContainer.style.border = '6px solid #8b7355';
    contentContainer.style.padding = '40px 50px';
    contentContainer.style.maxWidth = '700px';
    contentContainer.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
    contentContainer.style.fontFamily = '"Press Start 2P", cursive';
    contentContainer.style.fontSize = '13px';
    contentContainer.style.color = '#2d1f32';
    contentContainer.style.lineHeight = '2';
    contentContainer.style.textAlign = 'center';
    contentContainer.style.imageRendering = 'pixelated';
    contentContainer.style.animation = 'slideIn 0.5s ease';
    document.body.appendChild(contentContainer);
    
    // Animasyon ekle
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
    `;
    document.head.appendChild(style);
    
    const message = `Biliyorum, çok hata yaptım. Çok pişmanlık ve keşkem var ama bilmeni istiyorum, tüm bunlara rağmen seni gerçekten çok seviyorum ve sana olan sevgim hep gerçek olacak. Seninle olmak, yanındayken hissettiğim her şey benim için çok değerli.`;
    
    contentContainer.innerHTML = `
        <div style="margin-bottom: 30px; font-size: 16px; color: #d32f2f;">
            💌
        </div>
        <p style="margin: 0; word-wrap: break-word;">${message}</p>
        <div style="margin-top: 30px; font-size: 11px; color: #8b7355;">
            - Mete
        </div>
    `;
    
    // Kapat butonu
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '10px';
    closeBtn.style.right = '10px';
    closeBtn.style.background = 'transparent';
    closeBtn.style.border = 'none';
    closeBtn.style.fontSize = '20px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.color = '#8b7355';
    closeBtn.style.transition = 'all 0.2s ease';
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.color = '#d32f2f';
        this.style.transform = 'scale(1.2)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.color = '#8b7355';
        this.style.transform = 'scale(1)';
    });
    closeBtn.addEventListener('click', function() {
        contentContainer.remove();
    });
    
    contentContainer.appendChild(closeBtn);
}

// Müzik kontrol butonu ve panel
const musicControl = document.getElementById('musicControl');
const musicPanel = document.getElementById('musicPanel');
const closePanel = document.getElementById('closePanel');
const musicItems = document.querySelectorAll('.music-item');

// Play/Pause butonu - paneli aç/kapat veya müziği kontrol et
musicControl.addEventListener('click', function(e) {
    e.stopPropagation();
    
    // Eğer müzik çalıyorsa pause yap, değilse paneli aç
    if (musicControl.classList.contains('playing')) {
        bgMusic.pause();
        musicControl.classList.remove('playing');
    } else if (!musicPanel.classList.contains('open')) {
        musicPanel.classList.add('open');
    }
});

// Panel kapat butonu
closePanel.addEventListener('click', function(e) {
    e.stopPropagation();
    musicPanel.classList.remove('open');
});

// Şarkı seçimi
musicItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.stopPropagation();
        const src = this.getAttribute('data-src');
        
        console.log('Şarkı seçildi:', src);
        
        // Tüm itemlerden active class'ını kaldır
        musicItems.forEach(i => i.classList.remove('active'));
        
        // Seçili iteme active class ekle
        this.classList.add('active');
        
        // Önce mevcut müziği durdur
        bgMusic.pause();
        bgMusic.currentTime = 0;
        
        // Yeni şarkıyı yükle
        bgMusic.src = src;
        bgMusic.load();
        
        // Kısa bir gecikme sonra çal
        setTimeout(() => {
            bgMusic.play()
                .then(() => {
                    console.log('✓ Şarkı başarıyla çalıyor:', src);
                    musicControl.classList.add('playing');
                    
                    // Paneli kapat
                    setTimeout(() => {
                        musicPanel.classList.remove('open');
                    }, 200);
                })
                .catch(e => {
                    console.error('✗ Şarkı çalma hatası:', e);
                    alert('Şarkı çalınamadı. Lütfen tekrar deneyin.');
                });
        }, 100);
    });
});

// Müzik durumunu takip et
bgMusic.addEventListener('play', function() {
    console.log('Müzik çalıyor');
    musicControl.classList.add('playing');
});

bgMusic.addEventListener('pause', function() {
    console.log('Müzik durdu');
    musicControl.classList.remove('playing');
});

bgMusic.addEventListener('ended', function() {
    console.log('Şarkı bitti');
    musicControl.classList.remove('playing');
});

bgMusic.addEventListener('error', function(e) {
    console.error('Müzik yükleme hatası:', e);
    alert('Şarkı dosyası yüklenemedi. Dosya yolunu kontrol edin.');
});

// Müzik yüklendiğinde
bgMusic.addEventListener('loadeddata', function() {
    console.log('Şarkı yüklendi, süre:', bgMusic.duration);
});

// Klavye ile müzik kontrolü
document.addEventListener('keydown', function(e) {
    if (e.key === 'm' || e.key === 'M') {
        if (bgMusic.paused) {
            bgMusic.play();
            musicControl.classList.add('playing');
        } else {
            bgMusic.pause();
            musicControl.classList.remove('playing');
        }
    }
});

console.log('%c💕 Aptal Mete 💕', 'color: #ff69b4; font-size: 20px; font-weight: bold;');
console.log('%cMüzik kontrolü: Sağ alttaki butona tıklayın veya M tuşuna basın', 'color: #ffb3d9; font-size: 14px');
