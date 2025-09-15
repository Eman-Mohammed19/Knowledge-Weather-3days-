let data =[];
let day1 = document.getElementById('day1'); 
let weatherDetails = [];

document.querySelector('#submit').addEventListener('click', function(){
  search();
});
document.querySelector('#searchInput').addEventListener('input', function(){
  search();
});
function search(){
getWeather(searchInput.value);
}
async function getWeather(city="Abha"){
    let response = await fetch(` https://api.weatherapi.com/v1/forecast.json?key=b1b6a81d6a9b4385af4120937251209&q=${city}&days=3`);
    data = await response.json();
console.log(data);

 let box = ` <div class="text-center pt-4">
                   <h3 class="pt-4 fw-bold">${data.location.name}</h3>
                <h4 class="fs-1 fw-bold">${data.current.temp_c}°C</h4>
                <div class="text-start  pb-3"> <img src="https:${data.current.condition.icon}" alt="icon" class="text-primary"></div>
                <p class="text-start text-primary">${data.current.condition.text}</p>
                  <div class="row row1">
                  <div class="col-4 d-flex">
        <img src="images/icon-umberella.png" alt="" class="w-100"><p>${data.current.humidity}%</p>
    </div>
                  <div class="col-4 d-flex">
        <img src="images/icon-wind.png" alt=""class="w-100" > <p class="">${data.current.wind_kph}km/h</p>
    </div>
   
   
               </div>
                </div>`

document.querySelector('#td1').innerHTML=box;

let day2 =  data.forecast.forecastday[1];
let box1=`  <div class="text-center ps-5 pb-3 mx-5"> <img src="https:${day2.day.condition.icon}" alt="icon" class="text-primary"></div>
        <h4 class="fs-1 fw-bold">${day2.day.avgtemp_c} °C</h4>
        <h4 class="fs-4 fw-bold text-white-50 text-center">${day2.day.avgtemp_f} °</h4>
        <p class="text-start text-primary">${day2.day.condition.text}</p></div>`
document.querySelector('#td2').innerHTML=box1;

let day3 =  data.forecast.forecastday[2];
let box2=`  <div class="text-start ps-5 pb-3 mx-5"> <img src="https:${day3.day.condition.icon}" alt="icon" class="text-primary"></div>
        <h4 class="fs-1 fw-bold">${day3.day.avgtemp_c} °C</h4>
        <h4 class="fs-4 fw-bold text-white-50 text-center">${day3.day.avgtemp_f} °</h4>
        <p class="text-start text-primary">${day3.day.condition.text}</p></div>`
document.querySelector('#td3').innerHTML=box2;
}

getWeather()

// Display Days of Week
function findDayes(addDays , onlyDay = false){
 let date = new Date();
 date.setDate(date.getDate() + addDays);
 if(onlyDay){
    return date.toLocaleDateString( 'EG' , {weekday:'long'});
 } else{
     return date.toLocaleDateString("EG", {weekday:'long' , day: 'numeric',month: 'long' });
 }
}
let tblehead = document.querySelector('#tblehead');
let th1 = document.querySelector('.th1');
th1.textContent = findDayes(0,false);
tblehead.appendChild(th1);

let th2 = document.querySelector('.th2');
th2.textContent = findDayes(1,true);
tblehead.appendChild(th2);

let th3 = document.querySelector('.th3');
th3.textContent = findDayes(2,true);
tblehead.appendChild(th3);




{/* comment
               <div class="col-4 d-flex">
        <img src="images/icon-compass.png" alt="" class="w-100"> <p class="">${data.current.wind_dir}</p>
    </div> */}