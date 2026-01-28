
var sugarPrice = 120;
var komlaPrice =220;
var apple = 250;

var totalPrice = sugarPrice + komlaPrice + apple

 var shopkeeperGive = 1000;

 var shopkeeperRetrun = (shopkeeperGive - totalPrice)

 console.log( shopkeeperRetrun)

let weight = 60;
let hight = 66;
    let bmi = weight / (hight * hight) ;
    console.log(bmi);
   
if (bmi > 0 ){
    console.log(underweight);
}


function calculateBMI(weight, height) {

    // Step A: calculate BMI
    let bmi = weight / (height * height);

    // Step B: check BMI category using nested if-else
    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else {
        if (bmi >= 18.5 && bmi < 25) {
            category = "Normal weight";
        } else {
            if (bmi >= 25 && bmi < 30) {
                category = "Overweight";
            } else {
                category = "Obese";
            }
        }
    }

    // Step C: show result
    console.log("Your BMI is: " + bmi.toFixed(2));
    console.log("Health Category: " + category);
}

calculateBMI (85, 1.80)


function calculateBMI( weight, hight){
    let bmi = weight / (hight*hight);
    let category = ""

    if( bmi < 18.5 ){
        category = "underweight";
    } else{
        if (bmi >= 18.5 && bmi < 25){
            category="Normal Weight";
        } else{
            if(bmi >= 25 && bmi< 30) {
                category= "Over Weight";
            } else{
                category = "obese";
            }
        }
    }

    console.log("your BMI is :" + bmi.toFixed(2))
    console.log("Health Category :" + category)
}


calculateBMI( 78, 1.50)


function calculateGPA ( marks){
    let GPA = ""

    if ( marks >= 50 && marks < 60){
        GPA = "B"
    } else{
        if ( marks >= 60 && marks < 70){
            GPA = "A-"
        } else{
            if ( marks >= 70 && marks <= 80) {
                GPA = "A"
            } else {
            GPA = "Waiting for result"
        }
    }

    console.log( "Congress you get : " + GPA)

}
}

calculateGPA(90)


