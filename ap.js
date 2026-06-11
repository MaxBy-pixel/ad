var i = 1;

while (i <= 10) {
    console.log(i);
    i++;
}

for (var i = 2; i <= 20; i++) {
    if (i % 2 !== 0) {
        continue;
    }

    console.log(i);
}


for (var i = 1; i <= 10; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}


var n = 10;

for (var i = 1; i <= 20; i++) {
    if (i >= n) {
        break;
    }

    console.log(i);
}



var i = 1;

while (i <= 20) {
    if (i % 3 === 0) {
        i++;
        continue;
    }

    console.log(i);
    i++;
}