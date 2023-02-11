//RenderDragon

const renderVer = 0.1;

function loadDragon() {
const previoustext = document.getElementById("previoustext");
previoustext.innerHTML = previoustext.innerHTML + "RenderDragon found.<br>";
renderconected = true;
}



function inputFocus() {
	document.getElementById("dos-cursor").style.display = "inline-block";
	document.getElementById("inputer").innerHTML = "";
	
}

function inputBlur() {
	document.getElementById("dos-cursor").style.display = "none";
	
}