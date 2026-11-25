const btnEl = document.querySelector("#formatToggle");
const dateEl = document.querySelector("#date");
const amPmEl = document.querySelector("#ampm");
const hoursEl = document.querySelector("#hours");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");



let ampm=''

setInterval(() => {
  const now = new Date();
   
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  now.setHours(12)
  const hours = now.getHours();

  
  if (hours>=12){
    ampm="PM"
  }else{
    ampm="AM"
  }

  

  


  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
  hoursEl.textContent = hours;
  amPmEl.textContent= ampm
}, 1000);



let is24Hr= false;
btnEl.addEventListener("click",()=>{
  is24Hr=!is24Hr
 btnEl.textContent= is24Hr?"Switch to 12H":"Switch to 24H"
})

