// Assignment From Chapter 21 to 25: STRING METHODS

//Task# 01:
var firstName = prompt("Enter Your First Name:");
var lastName = prompt("Enter Your Last Name:");
var fullName = firstName + " " + lastName;
document.write("Welcome to My Website " + fullName + "<br>");

//==================================END====================================//

//Task# 02:
var userInput = prompt("Enter Your Favourite Mobile Phone Model");

if (userInput == null || userInput == "") {
    document.write("<br>You didn't enter a phone model.<br>")
}

else { document.write("<br>" + "My favorite phone is: " + userInput + "<br>Length of String: " + userInput.length + "<br>"); }


//==================================END====================================//

//Task# 03:
var country = "Pakistani";
document.write("<br>" + "String: " + country + "<br>Index of 'n': " + country.indexOf("n") + "<br>");

//==================================END====================================//

//Task:
var userInput2 = prompt("Enter One Character");

if (userInput2 == null || userInput2 == "") {
    document.write("<br>" + "You didn't Enter any Character." + "<br>");
}

else {
    var asciiValue = userInput2.charCodeAt(0);

    if (asciiValue >= 65 && asciiValue <= 90) {
        alert("You have Entered a Capital Letter");
    }
    else if (asciiValue >= 97 && asciiValue <= 122) {
        alert("You have Entered a Small Letter");
    }
    else if (asciiValue >= 48 && asciiValue <= 57) {
        alert("You have Entered a Number");
    }
    else if ((asciiValue >= 33 && asciiValue <= 47) || asciiValue == 64) {
        alert("You have Entered a Special Character");
    }
}


//==================================END====================================//

//Task# 04:
var a = "Hello World";
document.write("<br>" + "String: " + a + "<br>" + "Last index of 'l': " + a.lastIndexOf("l") + "<br>");

//==================================END====================================//

// Task# 05:
var country2 = "Pakistani";
document.write("<br>" + "String: Pakistani" + "<br>" + "Character at index 3: " + country2.charAt(3));

//==================================END====================================//

