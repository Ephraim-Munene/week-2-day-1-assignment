// fizzBuzz function that takes a number as input and prints the numbers from 1 to that number. For multiples of 3, it prints "Fizz" instead of the number, for multiples of 5, it prints "Buzz", and for multiples of both 3 and 5, it prints "FizzBuzz".
let fizzBuzz = (num) => {
    for (let i = 1; i <= num; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log('FizzBuzz');
    } 
    else if (i % 3 === 0) {
        console.log('Fizz');
    }
     else if (i % 5 === 0) {
        console.log('Buzz');
    } 
    else {
        console.log(i);
    }


    };
    
    
};



fizzBuzz(15); // Output: Fizz
// reverseString function
let reverseString = (str) => {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    } 
    return reversed;
};

console.log(reverseString('nairobi')); // Output: 'olleH'


//is Palindrome function
let isPalindrome = (str) => {
    let newstr = str.toLowerCase();
    let splitStr = newstr.split('');
    let reverseStr = splitStr.reverse();
    let joinStr = reverseStr.join('');
    return newstr === joinStr;
};
console.log(isPalindrome('racecar')); // Output: true

// find the largest number in an array
let findLargest = (arr) => {
    return Math.max(...arr);
};
console.log(findLargest([1, 5, 3, 9, 2])); // Output: 9

// find the largest number in an array
let theLargest = (arr) => {
    let largest = [0];

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > largest){
            largest = arr[i];
        }

    }
    return largest;
};
console.log(theLargest([10,45,2,67,231]));


// count the number of vowels in a string 
let vowels = ['a', 'e', 'i', 'o', 'u'];
let countVowels = (str) => {
    let lowerStr = str.toLowerCase();
    let count = 0;
    for(let i = 0; i < lowerStr.length; i++){
        if (vowels.includes(lowerStr[i])){
            count++;
        }
           
    }
    return count;
};

console.log(countVowels('javascript'));


// task2: Kenyan county object
// --- 1. COUNTY OBJECTS ---
const nairobiCounty = {  
    name: "Nairobi",  
    capital: "Nairobi City",  
    population: 4397073,  
    area: 696, 
    borders: ["Kiambu", "Machakos", "Kajiado"]
};

const mombasaCounty = {
    name: "Mombasa",
    capital: "Mombasa",
    population: 1208333,
    area: 229,
    borders: ["Kilifi", "Kwale"]
};


// TASK 2 

// Function A: Format population numbers with commas
function formatPopulation(num) {
    // JavaScript has a brilliant built-in tool that handles commas automatically based on location!
    return num.toLocaleString();
}

// Function B: Display formatted county summary
function displayCounty(county) {

    const formattedPop = formatPopulation(county.population);
    return `${county.name} County | Capital: ${county.capital} | Population: ${formattedPop} | Area: ${county.area} km²`;
}

// Function C: Format the borders array nicely into a sentence
function bordersString(county) {
    const list = county.borders;
    
    // Safety check: What if a county doesn't border anyone?
    if (list.length === 0) {
        return `${county.name} does not border any other counties.`;
    }
    // If it only borders 1 county
    if (list.length === 1) {
        return `${county.name} borders ${list[0]}.`;
    }
    // If it borders exactly 2 counties (like Mombasa)
    if (list.length === 2) {
        return `${county.name} borders ${list[0]} and ${list[1]}.`;
    }
    
    // For 3 or more counties 
    // 1. Grab everything EXCEPT the last item, and glue them with commas
    const startingCounties = list.slice(0, -1).join(", ");
    // 2. Grab just the very last item
    const lastCounty = list[list.length - 1];
    
    // 3. Stitch it all together with ", and "
    return `${county.name} borders ${startingCounties}, and ${lastCounty}`;
}





console.log(displayCounty(nairobiCounty));
console.log(bordersString(nairobiCounty));


console.log(displayCounty(mombasaCounty));
console.log(bordersString(mombasaCounty));

// TASK 3: Matatu Route Systems 
// --- 1. THE DATA ---
const routes = [  
  { name: "Route 11 - Eastleigh", fare: 50, stops: ["CBD", "Pangani", "Eastleigh", "Mathare"] },  
  { name: "Route 23 - Langata", fare: 80, stops: ["CBD", "Uhuru Gardens", "Langata", "Karen"] },  
  { name: "Route 33 - Rongai", fare: 100, stops: ["CBD", "Langata", "Ongata Rongai", "Rimpa"] },  
  { name: "Route 34 - South B", fare: 40, stops: ["CBD", "South B", "South C", "Nairobi West"] },  
  { name: "Route 44 - Buruburu", fare: 50, stops: ["CBD", "Jogoo Road", "Hamza", "Buruburu"] },  
  { name: "Route 46 - Donholm", fare: 60, stops: ["CBD", "Jogoo Road", "Donholm", "Kayole"] },  
  { name: "Route 58 - Kikuyu", fare: 120, stops: ["CBD", "Westlands", "Kinoo", "Kikuyu"] },  
  { name: "Route 100 - Githurai", fare: 70, stops: ["CBD", "Thika Road", "Roysambu", "Githurai"] },  
  { name: "Route 125 - Thika", fare: 200, stops: ["CBD", "Thika Road", "Ruiru", "Juja", "Thika"] },  
  { name: "Route 14 - Westlands", fare: 30, stops: ["CBD", "University Way", "Museum Hill", "Westlands"] }
];


// --- 2. THE FUNCTIONS ---

// Function 1: Find the cheapest route 
function cheapestRoute(allRoutes) {
    // make the first on the cheapest
    let cheapest = allRoutes[0];

    // Loop through the rest of the routes
    for (let i = 1; i < allRoutes.length; i++) {
        // if a route is cheaper then it becomes the cheapest
        if (allRoutes[i].fare < cheapest.fare) {
            cheapest = allRoutes[i];
        }
    }

    
    return "Cheapest: " + cheapest.name + " at KES " + cheapest.fare;
}


// Function 2: Find all routes passing through a specific stop
function routesThroughStop(allRoutes, stopToFind) {
    let matchingRoutes = [];

    // Loop through every single route object
    for (let i = 0; i < allRoutes.length; i++) {
        let currentRoute = allRoutes[i];
        
        // Loop through the inner "stops" array of the current route
        for (let j = 0; j < currentRoute.stops.length; j++) {
           
            if (currentRoute.stops[j] === stopToFind) {
                matchingRoutes.push(currentRoute.name);
            }
        }
    }

    
    let resultString = "";
    for (let k = 0; k < matchingRoutes.length; k++) {
        if (k === matchingRoutes.length - 1) {
            resultString = resultString + matchingRoutes[k]; // Last item, no comma
        } else {
            resultString = resultString + matchingRoutes[k] + ", ";
        }
    }

    return "Routes through " + stopToFind + ": " + resultString;
}


// Function 3: Calculate total fare for multiple route names
function journeyFare(allRoutes, routeNamesToCalculate) {
    let totalFare = 0;

    // Loop through the list of route names we want to calculate
    for (let i = 0; i < routeNamesToCalculate.length; i++) {
        let nameToFind = routeNamesToCalculate[i];

        // Search through our master routes array to find the matching object
        for (let j = 0; j < allRoutes.length; j++) {
            if (allRoutes[j].name === nameToFind) {
                // Found it! Add its fare to our running total
                totalFare = totalFare + allRoutes[j].fare;
            }
        }
    }

    return "Journey fare: KES " + totalFare;
}


// --- 3. TESTING AND EXPECTED OUTPUT ---

console.log(cheapestRoute(routes));
console.log(routesThroughStop(routes, "Westlands"));
console.log(journeyFare(routes, ["Route 14 - Westlands", "Route 58 - Kikuyu"]));