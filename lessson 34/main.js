
function printNames(){
    document.write("John")
    document.write("<br>")
    setTimeout(function(){document.write("Ana")},3000)
    document.write("Artan")
}

printNames()

var colors=["red","blue","purple","green"]

function changeColors(){
    document.querySelector('body').style.background = colors[Math.floor  (Math.random() * colors.length)]
}




var names=["angry","Blendi","Retari","narda"]

function changeNames(){
    document.querySelector('p').innerHTML = names[Math.floor (Math.random() * names.length)]
}
setInterval(changeColors(),1000)
setInterval(changeNames(),1000)







