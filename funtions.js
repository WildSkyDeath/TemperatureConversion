var modal = document.getElementById("myModal");
var btn = document.getElementById("myBtn");
var span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
  modal.style.display = "block";
}

span.onclick = function() {
  modal.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

btn.onclick 
function temperatureConverterCelcius(valNum) {
  valNum = parseFloat(valNum);
  document.getElementById("outputCelcius").innerHTML=(valNum-32)/1.8;
}

function temperatureConverterFahrenheit(valNum) {
  valNum = parseFloat(valNum);
  document.getElementById("outputFahrenheit").innerHTML=(valNum+32)*1.8;
}

var openDialogButton = document.getElementById('openDialog');
var closeDialogButton = document.getElementById('closeDialog');
var myDialog = document.getElementById('myDialog');
var celsiusInput = document.getElementById('celsiusInput');

openDialogButton.addEventListener('click', () => {
  myDialog.style.display = 'block';
});

closeDialogButton.addEventListener('click', () => {
  myDialog.style.display = 'none';
});

var resetDialogbutton = document.getElementById('resetDialog');
var celsiusInput = document.getElementById('inputCelcius');
var fahrenheitInput = document.getElementById('inputFahrenheit');

resetDialogbutton.addEventListener('click', () => {
  const celsius = parseFloat(celsiusInput.value);
  const fahrenheit = parseFloat(fahrenheitInput.value);
  if (!isNaN(celsius)) {
      const convertedFahrenheit = (null)
      fahrenheitInput.value = convertedFahrenheit;
      const convertedCelsius = (null)
      celsiusInput.value = convertedCelsius;
    }
  });
