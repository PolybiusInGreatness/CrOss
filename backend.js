//javascript Backend

let devMode = false;
let devColors = false;

let renderconected = false;

const previoustext = document.getElementById("previoustext");

const ver = "0.7";
const devicecount = 3;
let local = "C";
let drives = ["a", "b", "c"];

let effects = true;
let powerSave = false;

const bootinfo = ([
				  "Starting CrOss...<br>",
				  "System found: ",
				  " devices<br>",
				  "128K Memory test passed<br>",
				  "Scripts succussfuly running<br>",
				  "CrOss V"
				  
]);

let input = document.getElementById("inputer");

if (powerSave) {

document.addEventListener('mouseleave', e=>{
    document.querySelector("body").style.display = "none";
    document.getElementById("inputer").style.animationPlayState = "Paused";
    document.getElementById("dos-cursor").style.animationPlayState = "Paused";
    document.getElementById("dos-fakecursor").style.animationPlayState = "Paused";
    document.getElementById("previoustext").style.animationPlayState = "Paused";
    document.querySelector("body").querySelectorAll("::before")[0].style.animationPlayState = "Paused";
});

document.addEventListener('mouseover', e=>{
    
    let body = document.querySelector("body");
    
    
    if (body.style.display == "block") {
        return
    } else {
    
    body.style.display = "block";
    document.getElementById("inputer").style.animationPlayState = "running";
    document.getElementById("dos-cursor").style.animationPlayState = "running";
    document.getElementById("dos-fakecursor").style.animationPlayState = "running";
    document.getElementById("previoustext").style.animationPlayState = "running";
    
    }
     
});


}

document.getElementById("inputer").addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        
	    let cache = input.innerHTML;
        
        
        if (cache == "") {
            return
        }

        let fakecursor = document.getElementById("dos-fakecursor");
		//fakecursor.innerHTML = "<br>" + fakecursor.innerHTML;
		previoustext.innerHTML = previoustext.innerHTML + local + ":/>" + cache + "<br>";
		input.innerHTML = "";
		inputbox(false);
        compute(cache)
    }
});

function inputbox(state) {
    
    let inputer = document.getElementById("inputer");
    let cursorsection = document.getElementById("cursor-section");
    
    if (state == "prompt") {
        cursorsection.style.display = "block";
        inputer.contentEditable = true;
        
        
    } else if (state == true) {
        inputer.contentEditable = true;
        cursorsection.style.display = "block";
	
    } else {
        inputer.contentEditable = false;
        cursorsection.style.display = "none";
    }       
    
}


function writeToScreen(msg, variables, inline) { //inline is assumed true, variables is assumed not
    
    if (variables == false || variables == undefined) {
        
        if (inline == true || inline == undefined) {
            previoustext.innerHTML = previoustext.innerHTML + msg + "<br>";
        } else {
            previoustext.innerHTML = previoustext.innerHTML + msg;
        }
                
        
    } else {
    
    if (inline == true || inline == undefined) {
        previoustext.innerHTML = previoustext.innerHTML + eval(msg) + "<br>";
    } else {
        previoustext.innerHTML = previoustext.innerHTML + eval(msg);
    }
    
        
    }
}

function changeLocal(tempLocal) { 
    
    local = tempLocal;
    document.getElementById("dos-fakecursor").innerHTML = local + ":/>";    
}

function promptuser(msg, yes, cancel) { //outputs true if "yes", and vice verca | Defualts yes to yes and cancel to cancel
    
    writeToScreen(msg);
    
}

if (devMode == true) {
    document.getElementById("previoustext").innerHTML = "Dev mode: Enabled;<br><br>";
} else {
    document.getElementById("previoustext").innerHTML = bootinfo[0] + bootinfo[1] + devicecount + bootinfo[2] + bootinfo[3] + bootinfo[4] + bootinfo[5] + ver + "<br><br>";
}


document.getElementById("dos-fakecursor").innerHTML = local + ":/>";
document.querySelector("title").innerHTML = "CrOss V" + ver;
document.getElementById("dos-fakecursor").style.display = "inline-block";
document.getElementById("dos-cursor").style.display = "inline-block";
document.getElementById("inputer").style.display = "inline-block";
loadDragon();

function compute(cache, prompt) { //computes inputed text
    


if (cache.substr(0, 3) == "try" && cache.length > 4) {
        
		try {
        let temp = eval(cache.substr(4, cache.length - 4));
        
            if (temp != undefined) {
                writeToScreen(temp);
            } else {
                writeToScreen("done.")
            }
            
		inputbox(true);
	  	return
		} catch (err) {
		
		writeToScreen('Try Error, "' + cache.substr(4, cache.length - 4) + '"<br>Error: ' + err);
		inputbox(true);
		return
		
		}
	
} else



try {    //TRY start
    
    
let showcursotatend = true;
    
    cache = cache.toLowerCase();
    
    for (var i = 0; i < cache.length - 5; i++) {
        let anmper = cache.substr(i, 5);
        if (anmper === "&nbsp") {
            writeToScreen("Ending space error.")
            inputbox(true);
            return;
        }
    }
        
    if (prompt != undefined && prompt != false) {
        newscript(cache);
    }
    

    //commands

	if (cache.substr(0, 15) == 'writetoscreen("') {

		if (cache.length > 17 && cache.substr(cache.length - 2, 2) == '")') {
			writeToScreen(cache.substr(15, cache.length - 17));
			inputbox(true);
	  		return
		} else {
		  inputbox(true);
	  	  return	
		}

	  
	 	
	} else

    //dos specific
    if (cache == "ver") {

	if (renderconected == true) {
        
	writeToScreen("CrOss Ver: " + ver + "<br>RenderDragon Ver: " + renderVer);
	} else {

	writeToScreen("CrOss Ver: " + ver + "<br>");
	}
        inputbox(true);
        return
	
    } else

	if (cache.substr(0, 1) == "add device") {
		
		writeToScreen(":)")

	} else
    
    if (cache.substr(0, 2) == "cd") {

	if (drives.includes(cache.substr(3, 1)) != true) {
		writeToScreen("Error, drive " + cache.substr(3, 1).toUpperCase() + " was not found.");
		inputbox(true);
       		return
	}
       
        if (cache.length >= 5 || cache.length <= 3 ) { //|| cache.substr(3, 1) = 
            writeToScreen("Error, input condition is not valid.");
            
        }
        
        if (cache.length > 3 && cache.length < 5) {
            changeLocal(cache.substr(3, 1).toUpperCase()); 
        }     
        
        inputbox(true);
        return
    } else
    
    if (cache == "dir") {
        writeToScreen("'Directory of ' + local + ':/<br><br>1: Windows.exe<br>2: setup.exe<br>Two entries found. 100k/345k free.'", true)
        
        inputbox(true);
        return
    } else
    
    if (cache == "help" || cache == "?") {
        
	callHelp();
        inputbox(true);
        return
    }
    
    if (cache.substr(0, 3) == "cls") {
        
        if (cache.substr(4, 1) === "0") {
            document.getElementById("previoustext").style.color = "white";
            document.getElementById("dos-fakecursor").style.color = "white";
            document.getElementById("dos-cursor").style.color = "white";
            document.getElementById("inputer").style.color = "white";
        } else
        
        if (cache.substr(4, 1) === "1") {
            document.getElementById("previoustext").style.color = "red";
            document.getElementById("dos-fakecursor").style.color = "red";
            document.getElementById("dos-cursor").style.color = "red";
            document.getElementById("inputer").style.color = "red";
            
        } else
            
            
        if (cache.substr(4, 1) === "2") {
            document.getElementById("previoustext").style.color = "green";
            document.getElementById("dos-fakecursor").style.color = "green";
            document.getElementById("dos-cursor").style.color = "green";
            document.getElementById("inputer").style.color = "green";
            
        }
            
        if (cache.substr(6, 2) == "nc") { //if there is condition nc then dont clear screen
            inputbox(true);
            return
        } else if (cache.substr(4,1) == "?") {
	    writeToScreen("<br>Cls - Clear Screen Help<br><br>cls [color id] | [nc]<br><br>Id ---------- Color<br>0 ----> White on black<br>1 ----> Red on black<br><br>*Use nc for just color changes.");
	    inputbox(true);
            return

	} else {
            previoustext.innerHTML = "";
            inputbox(true);
            return            
        }
	
	        
    
    } else
    
    if (cache == "fullscreen") {
        document.querySelector("body").requestFullscreen();
        inputbox(true);
        
    } else
    

    if (cache == "exit") {
        document.querySelector("body").style.display = "none";
        return        
    }
    
    //script handling
    
    
    if (cache.substr(0,6) == "script") {
        
        if (cache.length >= 13 || cache.length <= 6) { //13 -> Script + [longest cond], 7 - > script (no con)
            writeToScreen("Error, input condition is not valid.");
            
        } else if (cache.substr(7,3) == "new") {
            
            inputbox("prompt");
            showcursotatend = false;
            promptuser("Please name your new file", "Yes", "No");       
            
        } else if (cache.substr(7,4) == "copy") {
            fhcghfghfg
            
        } else if (cache.substr(7,6) == "delete") {
            alert(cache.length + cache);
        }
        
        
        
                
     } else



    //Accessability YAY!

    if (cache.substr(0, 6) == "access") {
	if (cache.substr(7, 7) == "effects") {
		
		if (effects == true) {
	
	        
                document.getElementById("inputer").style.animationPlayState = "Paused";
                document.getElementById("dos-cursor").style.animationPlayState = "Paused";
                document.getElementById("dos-fakecursor").style.animationPlayState = "Paused";
                document.getElementById("previoustext").style.animationPlayState = "Paused";
                document.querySelector("body").querySelectorAll("::before")[0].style.animationPlayState = "Paused";
		effects = false;
		} else {
				
   		document.getElementById("inputer").style.animationPlayState = "running";
    		document.getElementById("dos-cursor").style.animationPlayState = "running";
    		document.getElementById("dos-fakecursor").style.animationPlayState = "running";
   		document.getElementById("previoustext").style.animationPlayState = "running";
    		document.querySelector("body").querySelectorAll("::before")[0].style.animationPlayState = "running";
		effects = true;
		}

		inputBox(true);
		return

	}
    }
    
    //dev  
         
    if (cache == "refresh") {
        location.reload();
    }
         
    	
    if (cache.substr(0, 3) == "dev") {
        
       if (cache.substr(4, 6) == "colors" && devMode == true) {
           
           if (devColors == false) {
               document.getElementById("previoustext").style.background = "green";
               document.getElementById("inputer").style.background = "red";
               document.getElementById("dos-cursor").style.background = "blue";
               document.getElementById("dos-fakecursor").style.background = "yellow";
               document.getElementById("dos-fakecursor").style.color = "black";
               writeToScreen("<strong>*DEV ONLY* Colors set</strong>");
               devColors = true;
           } else {
               document.getElementById("previoustext").style.background = "transparent";
               document.getElementById("inputer").style.background = "transparent";
               document.getElementById("dos-cursor").style.background = "transparent";
               document.getElementById("dos-fakecursor").style.background = "transparent";
               document.getElementById("dos-fakecursor").style.color = "white";
               writeToScreen("<strong>*DEV ONLY* Colors removed</strong>");
               devColors = false;
           }
           
        }
        
        inputbox(true);
        return
    }
         
         
    if (cache.substr(0, 4) == "test") {
        
        if (cache.substr(5, 1) == 1) {
            writeToScreen("'Hello world ' + ver ", true);
        } else if (cache.substr(5, 1) == '?') {
            writeToScreen("<br>Cls - Clear Screen Help<br><br>test [id]<br><br>Id ---------- Test<br>1 -----------> Ver<br>...<br><br>*This is set while in dev");
        } else {
            writeToScreen("Error, input condition is not valid.");
        }
    } else {
        previoustext.innerHTML = previoustext.innerHTML + 'Error, "' + cache + '" is not the name of a command, script or executable file.' + '<br>'
    }
    
    if (showcursotatend == true) {
          inputbox(true);
    }
    
    window.scrollBy(0, 60);
    
	
    
    
    
    } catch(err) {
    
        previoustext.innerHTML = "!!**********!!<br>";
        writeToScreen("There has been a fatal error, please contact the software maker, or refer to the help document. At this time, no recovery software has been written, please contact chris to recover unsaved inportant data (Do not close screen if this is you).<br>");
        writeToScreen("Please press Ctr + R to refresh if you would like to continue without saving any unsaved info.");
        writeToScreen('<br>Error: "' + err.stack + '"<br>');
        writeToScreen("CrOss Ver: " + ver);
        
} //try end

    
    
}
    

function newscript(cache) {
    writeToScreen(cache);
}