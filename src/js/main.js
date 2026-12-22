const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");

const file = document.getElementById("file");
const audio = document.getElementById("audio");

file.onchange = () => {
    if(!file.files.length){
        return;
    }

    audio.src = URL.createObjectURL(file.files[0]);
}