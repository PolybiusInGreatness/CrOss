//This Help is for in-CrOss Only!! Minified.
//use Help or ? to access this information

function callHelp() {

let cache = "";

for (let i = 0; i < helpinfo.length; i++) {
	cache = cache + "<br>" + helpinfo[i];
}

writeToScreen(cache);
} //Make one long string of all the help info then print that out. Br's are used to make new lines

const helpinfo = ([
"Topic ---> Info<br>",
"Help / ? - > Prints the help dialog, this",
"Access [effects] -> Changes acessability options. For permanant changes refer to the access file.",
"cls [color, nc] - > clears the screen, 0 = white 1 = red, 2 = green. Use nc for no clear.",
"dir - > Shows all directory entries for the active location.",
"ver - > Shows CrOss version information.",
"cd - > Changes the active directory (No use in this ver.).",
"fullscreen - > Sets the page fullscreen.",
"script [new, delete, copy, rename] - > does the action to a script defined in the condition.",
"*Scripts have no use in this ver. Script Copy Purposefuly crashes the system!!!*",
"try [Any Js Command] - > Automaticly computes JS and returns or gives errors.",
"writetoscreen('[anystring]') - > internal js cmd, (string, variables, autobr).",
"add device - > adds a new device (Whatever that means).",
"refresh - > refreshes the webpage.",
"exit - > sets the body display none (Might change)",
    
"<br>SUPER SECRET:<br>",
    
"*Type: 'Try devMode = true;' to use the command(s) below*",
"dev ['colors'] - > Dev comands, colors changes dev colors on / off.",

"<br>***Please note these commands and conditions are NOT case-sentitive***" 

]); //Spaces are not reflected, use a <br> (One is auto applied)