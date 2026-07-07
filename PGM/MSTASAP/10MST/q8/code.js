function calculateOrderPrice(orderArray) {
    // your code here
    let burgers = 0
    let fries = 0
    let coke = 0
    let cost = 0
    for (let i = 0; i < orderArray.length; i++){
        if (orderArray[i] == 'Burger')
            burgers += 1
        if (orderArray[i] == 'Fries')
            fries += 1
        if (orderArray[i] == 'Coke')
            coke += 1
    }
    cost += burgers * 7 + fries * 5 + coke * 3
    while ((burgers >= 1) && (fries >= 1) && (coke >= 1)) {
        cost -= 2
        burgers--
        fries--
        coke--
    }
    return cost
}


module.exports = calculateOrderPrice;

// examples

console.log(calculateOrderPrice(['Burger', 'Fries', 'Burger', 'Fries', 'Fries', 'Coke'])); // 30
console.log(calculateOrderPrice(['Coke', 'Coke', 'Coke'])); // 9
console.log(calculateOrderPrice(['Burger', 'Fries', 'Coke', 'Burger', 'Fries', 'Coke'])); // 26
