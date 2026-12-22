const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const file = document.getElementById("file");
const audio = document.getElementById("audio");

const SCREEN_WIDTH = canvas.width;
const SCREEN_HEIGHT = canvas.height;

let audioCtx;
let analyzer;
let data;
let animationId;

file.onchange = () => {
    if(!file.files.length){
        return;
    }

    audio.src = URL.createObjectURL(file.files[0]);
}

function draw() {

    if(!analyzer || !data){
        return;
    }

    analyzer.getByteFrequencyData(data);

    context.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    
    const barWidth = SCREEN_WIDTH / data.length;

    for(let i = 0; i < data.length; i++){
        const height = (data[i] / 255) * SCREEN_HEIGHT;

        context.fillStyle = "white"
        context.fillRect(i * barWidth, SCREEN_HEIGHT - height, Math.max(1, barWidth - 2), height);
    }

    animationId = requestAnimationFrame(draw);
}



audio.onplay = () => {
    if(!audioCtx){
        audioCtx = new AudioContext();

        const source = audioCtx.createMediaElementSource(audio);
        analyzer = audioCtx.createAnalyser();
        analyzer.fftSize = 128;
        
        source.connect(analyzer);
        analyzer.connect(audioCtx.destination);

        data = new Uint8Array(analyzer.frequencyBinCount);

        // console.log(data);
    }
        
    audioCtx.resume();
    cancelAnimationFrame(animationId);
    draw();
}

audio.onpause = () => {
    cancelAnimationFrame(animationId);
}
requestAnimationFrame(draw());
