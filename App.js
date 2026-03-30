const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', async function(){
    let city = document.getElementById('city-input').value;
    try {
        let response = await fetch(`http://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=564dead65d2808cab2ca715e6cef3962&units=metric`);
        let data = await response.json();
        console.log(data);
        
    result.innerHTML = `Temperature: ${data.main.temp}\u00b0c`;}
        catch (error) {
            result.innerHTML = 'Error fetching weather data';
        }   
});
