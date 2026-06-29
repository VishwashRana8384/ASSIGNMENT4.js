
// ===================== Q1. Find the Product =====================
function Find_Prod(arr) {
    let product = 1;

    for (let i = 0; i < arr.length; i++) {
        product *= arr[i];
    }

    return product;
}

// ===================== Q2. Find the Sum =====================
function Find_Sum(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

// ===================== Q3. Count Occurrences =====================
function findCount(arr, K) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === K) {
            count++;
        }
    }

    return count;
}

// ===================== Q4. Even Odd =====================
function findEvenOdd(arr) {
    let even = 0;
    let odd = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0)
            even += arr[i];
        else
            odd += arr[i];
    }

    return [even, odd];
}

// ===================== Q5. Find whether the number is present or not =====================
function Find_Num(arr, M) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === M) {
            return "YES";
        }
    }

    return "NO";
}

// ===================== Q6. Higher Age =====================
function highAge(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= 18) {
            result.push(arr[i]);
        }
    }

    return result;
}

// ===================== Q7. Increment the Array Elements =====================
function Inc_Arr(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i] + 1;
    }

    console.log(arr.join(" "));
}

// ===================== Q8. Pass or Fail =====================
function isAllPass(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 32) {
            return "NO";
        }
    }

    return "YES";
}

// ===================== Q9. Unique Color Shirt =====================
function uniqueShirts(arr) {
    let obj = {};

    for (let i = 0; i < arr.length; i++) {
        obj[arr[i]] = (obj[arr[i]] || 0) + 1;
    }

    let count = 0;

    for (let key in obj) {
        if (obj[key] === 1) {
            count++;
        }
    }

    return count;
}

// ===================== Q10. Min and Max =====================
function Min_Max(arr) {
    let min = arr[0];
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min)
            min = arr[i];

        if (arr[i] > max)
            max = arr[i];
    }

    return [min, max];
}

