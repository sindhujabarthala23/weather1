async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const apiKey = '453395871f6dd3a5f608b4ae58ef97dd'; // Replace with your own key if needed
  const url = https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric;

  try {
    const response = await fetch(url);
    const data = await response.json(); 

    if (data.cod === 200) {
      const temp = data.main.temp;
      document.getElementById('resultBox').innerText = Temperature at ${city}: ${temp}°C;
    } else {
      document.getElementById('resultBox').innerText = City not found. Please try again.;
    }
  } catch (error) {
    document.getElementById('resultBox').innerText = Error fetching data.;
  }
}