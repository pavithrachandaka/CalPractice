var NumField1 = document.getElementById('NumField1');
var NumField2 = document.getElementById('NumField2');
var ResultField = document.getElementById('ResultField');
var form = document.getElementById('XisWhat%OfY');
form.addEventListener('submit' , function(event){
    if(!NumField1.value||!NumField2){
    alert("please enter values in the field!!");
    }else{
        var x=parseFloat(NumField1.value);
        var y=parseFloat(NumField2.value);
        var result = x/y;
        var percent =result * 100;

        ResultField.innerText = "Answer: " + percent + "%" ;
        event.preventDefault();
    }

});
