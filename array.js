if (arr.length === 0) {
    console.log("Array is empty");
} else {
    let largest = arr[0];
    for (let num of arr) {
        if (num > largest) {
            largest = num;
        }
    }
    console.log(largest);
}
