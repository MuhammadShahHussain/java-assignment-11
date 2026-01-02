// Q 1
function power(a, b) {
    var result = 1;
    for (var i = 1; i <= b; i++) {
        result = result * a;
    }
    return result;
}

document.write(power(2, 3)); // 8


// Q 2
function leapYear(year) {
    if (year % 4 == 0) {
        document.write("Leap Year");
    } else {
        document.write("Not a Leap Year");
    }
}

leapYear(2020);


// Q 3
function semiPerimeter(a, b, c) {
    var s = (a + b + c) / 2;
    return s;
}

function areaTriangle(a, b, c) {
    var s = semiPerimeter(a, b, c);
    var area = s * (s - a) * (s - b) * (s - c);
    return area;
}

document.write(areaTriangle(5, 6, 7));


// Q 4
function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
    var total = m1 + m2 + m3;
    return (total / 300) * 100;
}

function mainFunction() {
    var avg = average(70, 80, 60);
    var per = percentage(70, 80, 60);

    document.write("Average: " + avg + "<br>");
    document.write("Percentage: " + per);
}

mainFunction();


// Q 5
function myIndexOf(str, ch) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] == ch) {
            return i;
        }
    }
    return -1;
}

document.write(myIndexOf("hello", "e"));


// Q 6
function removeVowels(sentence) {
    var result = "";
    for (var i = 0; i < sentence.length; i++) {
        var ch = sentence[i];
        if (ch != "a" && ch != "e" && ch != "i" && ch != "o" && ch != "u") {
            result = result + ch;
        }
    }
    return result;
}

document.write(removeVowels("javascript"));


// Q 7
function countVowels(text) {
    var count = 0;

    for (var i = 0; i < text.length; i++) {
        switch (text[i] + text[i + 1]) {
            case "ea":
            case "ui":
            case "ea":
                count++;
                break;
        }
    }
    return count;
}

document.write(countVowels("Pleases read this application"));


// Q 8
function meter(km) {
    document.write("Meters: " + (km * 1000) + "<br>");
}

function feet(km) {
    document.write("Feet: " + (km * 3280) + "<br>");
}

function inches(km) {
    document.write("Inches: " + (km * 39370) + "<br>");
}

function cm(km) {
    document.write("Centimeters: " + (km * 100000) + "<br>");
}

meter(5);
feet(5);
inches(5);
cm(5);


// Q 9
function overtime(hours) {
    if (hours > 40) {
        var extra = hours - 40;
        var pay = extra * 12;
        document.write("Overtime Pay: Rs " + pay);
    } else {
        document.write("No Overtime");
    }
}

overtime(45);

// Q10
function currency(amount) {
    var hundreds = amount / 100;
    var fifty = 0;
    var ten = 0;

    document.write("100 Notes: " + hundreds);
}

currency(500);


// chapter no 43-48

// Q 1
<a href="#" onclick="alert('Link clicked')">Click Me</a>


// Q 2
<img src="mobile.jpg" onclick="alert('Thanks for purchasing')" />


// Q 3
<button onclick="this.parentNode.parentNode.remove()">Delete</button>


// Q 4
<img src="pic1.jpg"
onmouseover="this.src='pic2.jpg'"
onmouseout="this.src='pic1.jpg'" />


// Q 5
<p id="count">0</p>
<button onclick="inc()">Increase</button>
<button onclick="dec()">Decrease</button>

<script>
var c = 0;
function inc() {
    c++;
    document.getElementById("count").innerHTML = c;
}
function dec() {
    c--;
    document.getElementById("count").innerHTML = c;
}
</script>

