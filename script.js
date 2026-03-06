function calculateArea() {
    var  choice =  prompt (
        "Welcome to area calculator.\n"+
        "Please select one.\n"+
        "1. Area of a triangle\n"+
        "2. Area of a circle.\n"+
        "3. Area of a rectangle.\n"+
        "4. Area of a parallelogram.\n"
    );

    if (choice == 3) {
        var a = prompt ("Enter length");
        var b = prompt("Enter breadth");
        var result = Number(a) * Number(b);
        alert ("Area is " + result)
    }

    if (choice == 1) {
        var a = prompt("Enter height");
        var b = prompt("Enter base");
        var result = (Number(a) * Number(b)) /2;
        alert("Area is " + result)
    }

    if (choice == 2) {
        var a = prompt("Enter radius");
        var result = 3.1416 *Number(a) * Number(a);
        alert("Area is " + result)
    }

    if (choice == 4) {
        var a = prompt("Enter height");
        var b = prompt("Enter corresponding base");
        var result = Number(a) * Number(b);
        alert("Area is " + result)
    }

}