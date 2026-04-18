// LOGIN CONDITION

// user name => admin password => admin => Admin login
// user=>User@gmail.com password => 123456 =>user login 
// Invalid user

// var username = prompt("Enter UserName");
// var password = prompt("Enter Your Password");

// if(!username || !password){
//     alert("All fields required");
// }

// else if(username=="Asif Ali" && password=="Asif123" ){
//     document.write("Admin login");
// }

// else if(username=="asif@gmail.com" && password=="123456"){
//     document.write("user login");
// }

// else{
//      document.write("Invalid Email and Password");
// }



// DISCOUNT CONDITION!


// var totalamount = +prompt("Enter Total Amount");
// var membership = prompt("Do you byed membership");
// var membership = confirm("Ok if Subscription buyed and Calcel if not buyed");

// if(!totalamount){
//     document.writeln("Please Enter data");
// }

// else if(membership==true){
//     var discountAmount = totalamount*0.2
//     var leftAmount = totalamount - discountAmount
//     document.writeln("<h1> Congratulations! You got 20% discount <br> And your new amount is : " + leftAmount + "Rs" +"</h1>" );
// }

// else{
//     document.writeln("<h1> Your Total Amount is : " + totalamount + "Rs" + "</h1>" );
// }



// DISCOUNT CONDITION 2

var totalamount = +prompt("Enter Total Amount");
// var membership = prompt("Do you byed membership");


if(!totalamount){
    document.writeln("Please Enter data");
}

else{
    var membership = confirm("Ok if Subscription buyed and Calcel if not buyed");
    if(membership==true){
        var membershipcard = prompt("Enter Card Number \n1) Gold \n2) Silver \n3) Platinum ");
        if(membershipcard == 1){
            var discountAmount = totalamount*0.5;
            var leftAmount = totalamount - discountAmount;
            document.writeln("<h1> Congratulations! You got 50% discount <br> And your new amount is : " + leftAmount + "Rs" 
            +"</h1>" );
        }

        if(membershipcard==2){
            var discountAmount = totalamount*0.3
            var leftAmount = totalamount - discountAmount;
            document.writeln("<h1> Congratulations! You got 30% discount <br> And your new amount is : " + leftAmount + "Rs" 
            +"</h1>" );
        }

        if(membershipcard==3){
            var discountAmount = totalamount*0.2
            var leftAmount = totalamount - discountAmount;
            document.writeln("<h1> Congratulations! You got 20% discount <br> And your new amount is : " + leftAmount + "Rs" 
            +"</h1>" );
        }

        else{
            document.writeln("<h1>First check your card no Then pay your amount</h1>");
        }
}

else{
    document.writeln("<h1> Your Total Amount is : " + totalamount + "Rs" + "</h1>" );
}
}