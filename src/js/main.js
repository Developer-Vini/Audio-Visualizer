const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const file = document.getElementById("file");
const audio = document.getElementById("audio");

let audioCtx;
let analyzer;
let data;

file.onchange = () => {
    if(!file.files.length){
        return;
    }

    audio.src = URL.createObjectURL(file.files[0]);
}

audio.onplay = () => {
    if(!audioCtx){
        audioCtx = new AudioContext();

        const source = audioCtx.createMediaElementSource(audio);
        analyzer = audioCtx.createAnalyser();

        source.connect(analyzer);
        
        analyzer.connect(audioCtx.destination);
        analyzer.fftSize = 128;

        data = new Uint8Array(analyzer.frequencyBinCount);

        // console.log(data);
    }

    audioCtx.resume();
}
