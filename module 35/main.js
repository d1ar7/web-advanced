function search(){
    var input,ul,li,filter;
    input = document.getElementById("myInput")
    ul = document.getElementById("myList")
    filter = input.value.toUppercase()
    li = ul.getElementsByTagName("myList")
}
for (i=0;i<li.length;i++){
    a = li[i]
    txtValue = a.txtContent
}
for(i=0;i<li.length;i++)
{
    a=li[i];
    txtValue=a.textContent;

    if(txtValue.toUpperCase().indexOf(filter)>-1){
        li[i].style.display="block";
    }
    else{
        li[i].style.display="none";
    }
}