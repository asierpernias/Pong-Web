const d = document.getElementById('d');
const bgCtx = d.getContext('2d');

function resize(){
    d.width = window.innerWidth;
    d.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

let timer = 0;

function drawWaves(){
    bgCtx.fillStyle = '#0a0014';
    d.fillRect(0, 0, d.width, d.height);

    const waveConfigs = [
        { amplitude: 60, frequency: 0.008, speed: 0.02, color: 'rgba(180, 100, 255, 0.5)', yOffset: 0.3 },
        { amplitude: 40, frequency: 0.012, speed: 0.015, color: 'rgba(120, 60, 255, 0.4)', yOffset: 0.5 },
        { amplitude: 80, frequency: 0.006, speed: 0.025, color: 'rgba(220, 150, 255, 0.3)', yOffset: 0.7 }
    ];

    waveConfigs.forEach(wave =>{
        bgCtx.beginPath();
        bgCtx.strokeStyle = wave.color;
        bgCtx.lineWidth = 2;

        const baseY = d.height * wave.yOffset;

        for (let x = 0; x <= d.width; x=+2){
            const y = baseY + Math.sin(x*wave.frequency + time * wave.speed) *wave.amplitude;
            if (x=== 0){
                bgCtx.moveTo(x, y);
            } else {
                bgCtx.lineTo(x, y);
            }
        }
        bgCtx.stoke();
    });
    time++;
    requestAnimationFrame(drawWaves);
}

drawWaves();