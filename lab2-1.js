// Функція для перевірки, чи є число цілим
function isInteger(num) {
    return Number.isInteger(num);
}

// Функція для знаходження простих чисел у заданому діапазоні
function findPrimes(a, b) {
    console.log(`Прості числа на інтервалі [${a}, ${b}]:`);
    
    for (let i = a; i <= b; i++) {
        if (i < 2) continue; // Числа менше 2 не є простими
        
        let isPrime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) {
            if (i % j === 0) {
                isPrime = false;
                break;
            }
        }
        
        if (isPrime) {
            console.log(i);
        }
    }
}
