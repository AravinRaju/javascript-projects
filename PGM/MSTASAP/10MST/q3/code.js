function identifyGrowthStage(daysSincePlanting) {
    // your code here
    if (daysSincePlanting > 60)
        return "flowering"
    else if (daysSincePlanting >= 22)
        return "vegetative"
    else if (daysSincePlanting >= 8)
        return "seedling"
    else if (daysSincePlanting >= 1);
        return "germination"

}

module.exports = identifyGrowthStage;

// examples

console.log(identifyGrowthStage(15)); // seedling
console.log(identifyGrowthStage(45)); // vegetative
console.log(identifyGrowthStage(7)); // germination
