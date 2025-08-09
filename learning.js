let messages= [
    "Hello, how are you doing?",
    "I am great, thank you? How about you??",
    "All good, I am working on my portfolio lately.."
]

let newMessage = "Same here!"

messages.push(newMessage)
console.log(messages)
messages.pop()
console.log(messages)

// learning how to count in js
for(let i=1; i<10; ++i){
    console.log(i)
}

//Array of items with various datatypes.
let details = [["Kalyan", 20, "Karimnagar"] ,
               ["Nivedita", 21, "Patna"]];

console.log(details[0][0])

//math.random() = generates random number and 
// it is in the range 0 to 1, 1 is not included

//Objects
let course = {
    title : 'CSS',
    lessons : 16
}

let airbnbCastleListings = {
    hasCastle : false,
    castleName : "Madhusudhan",
    pricePerNight : 400,
    nearbyLocations : ['Esplanade', ' B.Garden', ' RabindraSadan'],
}

console.log(airbnbCastleListings.nearbyLocations[2] + " " + airbnbCastleListings.castleName)

let KS = {
    Name : "Kalyan",
    Age: 20,
    country : "India"
}

function logData(Person){
    console.log(`${Person.Name} is ${Person.Age} years old and lives in ${Person.country}.`)
}

logData(KS)

let largeCountries = ["China", "India", "USA", "Indonesia", "Pakistan"]
console.log("The largest countries of World")
for(let i=0; i<largeCountries.length; i++){
    console.log(largeCountries[i])
    // console.log("\n")
}

// shift and unshift : both are used to remove or add elements in the beginning of the array respectively.
//Both methods can take several arguments and follows the order given to it.
//Unshift(a,b,c) = pushes a first then b and c, pre existing elements in the array are moved to higher indices respectively.
//Similary shift() returns undefined value if the array is empty else it will remove the top most element of the array 
// and returns the top most element.

largeCountries = ["Tuvalu", "India", "USA", "Indonesia", "Monaco"]
largeCountries.shift()
largeCountries.unshift('China')
console.log(largeCountries)
largeCountries.pop()
largeCountries.push("Pakistan")
console.log(largeCountries)

let items = [
    "Rock", "Paper", "Scissor"
]

function gameRules(item1, item2){
    if(item1 === "Paper" && item2 ==="Scissor") return "Scissor"
}
function item(){
    return Math.floor(Math.random()*3); 
}

function game(){
    let randi1 = items[item()];
    let randi2 = items[item()];
    if(randi1 === randi2) game();
    else console.log()
}