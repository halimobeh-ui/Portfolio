/**
 * MATRIX BACKGROUND ANIMATION
 * High-performance falling characters effect
 */

const canvas = document.getElementById('matrix-bg');
if (canvas) {
    const ctx = canvas.getContext('2d');

    // Matrix characters
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%\"'#&_(),.;:?!\\|{}<>[]^~";
    const charArray = characters.split("");

    let fontSize = 16;
    let columns = 0;
    let drops = [];

    // Initialize/Reset
    function init() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        columns = Math.floor(canvas.width / fontSize);
        drops = [];
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100; // Start at different heights
        }
    }

    // Drawing
    function draw() {
        // Semi-transparent black background to create trail effect
        ctx.fillStyle = "rgba(10, 10, 15, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Text style
        ctx.fillStyle = "#00f5ff"; // neon-cyan
        ctx.font = fontSize + "px 'Orbitron', monospace";
        ctx.textBaseline = "top";

        // Loop over drops
        for (let i = 0; i < drops.length; i++) {
            // Pick a random character
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            
            // Render the character
            const x = i * fontSize;
            const y = drops[i] * fontSize;
            
            // Randomly vary opacity for "flicker" look
            const opacity = Math.random() * 0.5 + 0.2;
            ctx.fillStyle = `rgba(0, 245, 255, ${opacity})`;
            
            ctx.fillText(text, x, y);

            // Increment Y position
            drops[i]++;

            // Reset drop to top if it reaches bottom
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
        }
    }

    // Resize Event
    window.addEventListener('resize', init);

    // Start
    init();
    setInterval(draw, 33); // ~30 FPS
}
