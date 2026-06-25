let time = 1500;
let timer;

function startTimer(){
  timer = setInterval(function(){

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").innerHTML =
    minutes + ":" + seconds;

    time--;

  },1000);
}

function resetTimer(){
  clearInterval(timer);
  time = 1500;
  document.getElementById("timer").innerHTML = "25:00";
}
