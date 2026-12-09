
// function printNames(){
//     document.write("John")
//     document.write("<br>")
//     setTimeout(function(){document.write("Ana")},3000)
//     document.write("Artan")
// }

// printNames()

// var colors=["red","blue","purple","green"]

// function changeColors(){
//     document.querySelector('body').style.background = colors[Math.floor  (Math.random() * colors.length)]
// }




// var names=["angry","Blendi","Retari","narda"]

// function changeNames(){
//     document.querySelector('p').innerHTML = names[Math.floor (Math.random() * names.length)]
// }
// setInterval(changeColors(),1000)
// setInterval(changeNames(),1000)


var circle = document.getElementById("circle")
var timeStart = new Date().getTime()

function showCircle() {
    circle.style.display = "block";
    circle.style.top = Math.random() * 500 + "px";
    circle.style.left = Math.random() * 900 + "px";
    circle.style.backgroundColor = randomColor()
    timeStart = new Date().getTime()
}

showCircle()

circle.onclick = function() {
    circle.style.display = "none";
    setTimeout(showCircle, 1000)
var timeEnd = new Date().getTime()
var time = (timeEnd - timeStart)/1000
showTime.innerHTML = time + 's'
}
function randomColor() {
    var SWEF
}

     function randomColor() {
    var s = '0123456789ABCDEF';
    var color = '#';

    for (var i = 0; i < 6; i++) {
        color = color + s[Math.floor(Math.random() * 16)];
    }

    return color;
}





