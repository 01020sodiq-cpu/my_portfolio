// ==========================================================================
// THREE.JS INTERACTIVE CYBER BACKGROUND
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('canvas-container');
    if (!container) return;

    // 1. Scene sozlash
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030308, 0.0025);

    // 2. Kamera sozlash
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 250;

    // 3. WebGL Renderer sozlash
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Zarrachalar (Particles - Starfield) yaratish
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x00f0ff); // Neon ko'k
    const color2 = new THREE.Color(0xbd00ff); // Neon binafsha
    const tempColor = new THREE.Color();

    for (let i = 0; i < particleCount * 3; i += 3) {
        // Tasodifiy koordinatalar (koinot bo'ylab tarqatish)
        positions[i] = (Math.random() - 0.5) * 800;     // X
        positions[i + 1] = (Math.random() - 0.5) * 800; // Y
        positions[i + 2] = (Math.random() - 0.5) * 800; // Z

        // Ranglar gradiyenti
        const mixRatio = Math.random();
        tempColor.copy(color1).lerp(color2, mixRatio);
        colors[i] = tempColor.r;
        colors[i + 1] = tempColor.g;
        colors[i + 2] = tempColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Dumaloq zarrachalar yaratish uchun canvas yordamida texture chizamiz
    const createCircleTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        return new THREE.CanvasTexture(canvas);
    };

    const material = new THREE.PointsMaterial({
        size: 2.5,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        map: createCircleTexture(),
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 5. Pastki qism uchun kiber panjara (Grid Helper)
    const gridHelper = new THREE.GridHelper(1000, 45, 0x00f0ff, 0x0c0c24);
    gridHelper.position.y = -160;
    gridHelper.material.opacity = 0.25;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // 6. Sichqoncha va Parallaks Interaktivligi
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    let windowHalfX = window.innerWidth / 2;
    let windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX) * 0.04;
        mouseY = (event.clientY - windowHalfY) * 0.04;
    });

    // Mobil telefonlar uchun giroskop (qiya qilish parallaksi)
    window.addEventListener('deviceorientation', (event) => {
        if (event.beta !== null && event.gamma !== null) {
            mouseX = event.gamma * 1.2;
            mouseY = (event.beta - 50) * 1.2; // nominal ko'rish burchagi sozlamasi
        }
    });

    // 7. Ekran o'lchami o'zgarganda yangilash (Resize)
    window.addEventListener('resize', () => {
        windowHalfX = window.innerWidth / 2;
        windowHalfY = window.innerHeight / 2;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // 8. Animatsion Loop
    const animate = () => {
        requestAnimationFrame(animate);

        // Kamera pozitsiyasini silliq harakatlantirish (Parallaks)
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (-targetY - camera.position.y) * 0.05;
        camera.lookAt(scene.position);

        // Fazodagi zarrachalarni sekin aylantirish
        particles.rotation.y += 0.0002;
        particles.rotation.x += 0.0001;

        // Kiber panjarani cheksiz harakatga keltirish (oldinga siljish effekti)
        gridHelper.position.z += 0.45;
        if (gridHelper.position.z > 22.2) {
            gridHelper.position.z = 0;
        }

        renderer.render(scene, camera);
    };

    animate();
});
