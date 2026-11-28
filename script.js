const btnEl = document.querySelector("#formatToggle");
const dateEl = document.querySelector("#date");
const amPmEl = document.querySelector("#ampm");
const hoursEl = document.querySelector("#hours");
const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");


const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
 
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

let month, year, date, day ;
let minutes;
let seconds;
let currentHour;
let displayHour;

let is24Hr=false;

let ampm=''

function getTime(){
   const now = new Date();
   month=now.getMonth()
   year= now.getFullYear()
   day=now.getDay()
   console.log(day);
   date=now.getDate()
   minutes = now.getMinutes();
   seconds = now.getSeconds();
  now.setHours(0)
   currentHour = now.getHours();
  
  if (is24Hr){

    displayHour = currentHour
  }else{

    displayHour=currentHour%12
    if (displayHour===0){
       displayHour=12
    }
  }
  
  
  if (is24Hr){
    ampm=""
  }else{
    if (currentHour>=12){
    ampm="P.M"
    
  }else{
    ampm="A.M"
  }

  }
}

function render(){
  dateEl.textContent= `${days[day]}, ${months[month]} ${date}, ${year}`

  minutesEl.textContent = String(minutes).padStart(2,"0");
  secondsEl.textContent = String(seconds).padStart(2,"0");
  hoursEl.textContent = String(displayHour).padStart(2,"0");
  amPmEl.textContent= ampm
}








setInterval(() => {
 
  getTime()
  
  render()


  


}, 1000);




btnEl.addEventListener("click",()=>{
  is24Hr=!is24Hr
 btnEl.textContent= is24Hr?"Switch to 12H":"Switch to 24H"
})

