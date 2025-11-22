let myWindow;
 function openWindow(){
myWindow = window.open("https://www.facebook.com")
 }

 function closeWindow(){
    if(myWindow)myWindow.close();
 }

 function resizeWindow(){
    if(myWindow)myWindow.resizeTo(600, 500);
 }

 function moveWindow(){
     if(myWindow)myWindow.moveTo(200, 200);
 }

 function printWindow(){
    window.print();
 }

 document.write("screen width: " + screen.width + " px <br>");

 document.write("screen height: " + screen.height + " px <br>");

 document.write("screen available width: " + screen.availWidth + " px <br>");

 document.write("screen available height: " + screen.availHeight + " px <br>");
 document.write("screen color depth: " + screen.colorDepth + " px <br>");
  document.write("screen pixel depth: " + screen.pixelDepth + " px <br>");

 document.getElementById("id1").innerHTML =
            "Page location is: <br>" + window.location.href;

            document.getElementById("id2").innerHTML =
"Page hostname is " + window.location.port;

function goBack() {
  window.history.back()
}
function goForward() {
  window.history.forward()
}

// document.getElementById("id3").innerHTML =
// "cookiesEnabled is " + navigator.cookieEnabled;

// document.getElementById("id3").innerHTML = document.getElementById("demo").innerHTML =
// "navigator.appName is " + "navigator.appCodeName is " + navigator.appCodeName;


// if (confirm("Press a button!")) {
//   txt = "You pressed OK!";
// } else {
//   txt = "You pressed Cancel!";
// }

let person = prompt("Please enter your name", "Harry Potter");
let text;
if (person == null || person == "") {
  text = "User cancelled the prompt.";
} else {
  text = "Hello " + person + "! How are you today?";
  document.getElementById("id4").innerText=text;
}

