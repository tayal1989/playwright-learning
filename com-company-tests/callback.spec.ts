// Explaining callback functionality
function add(a:number, b:number, callback: Function):number {
    const c:number = a + b;
    callback();
    console.log("Output :", c);
    return c;
}

function greet() {
    console.log("Vishal");
}

add(4, 3, greet);


// Explaining promise function
function findEvenNumber(value:number, delay:number) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(value % 2 == 0) {
                resolve(value);
            } else {
                reject(new Error("Value is not even number."));
            }
        }, delay);
    });
}

findEvenNumber(5, 1000)
    .then(result => {
        console.log("Getting result with even number :", result);
    })
    .catch(error => {
        console.error("Promise Error :", error.message);
    });