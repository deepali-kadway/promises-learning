// Promises in JS is an object that manages asynchronous operations.
// Asynchronous operations can be querying a database, fetching a file, API calls, etc.
// A promise object returns a value.
// states: Pending -> Resolve or Reject
// If the promise is successful, it is resolved.
// If the promise fails, it is rejected.

function walkDog(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogWalked = true; // Simulating a successful dog walk
            if(dogWalked){
                resolve("Dog walked successfully!");
            }
            else{
                reject("Failed to walk the dog.");
            }
        }, 1500)
    })
}

function cleanKitchen(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const kitchenCleaned = true; // Simulating a successful kitchen clean
            if(kitchenCleaned){
                resolve("Kitchen cleaned successfully!");
            }
            else{
                reject("Failed to clean the kitchen.");
            }
        }, 2500)
    })
}

function takeOutTrash(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const trashTakenOut = false; // Simulating an unsuccessful trash take out
            if(trashTakenOut){
                resolve("Trash taken out successfully!");
            }
            else{
                reject("Failed to take out the trash.");
            }
        },500)
    })
}

walkDog().then(message => {console.log(message); return cleanKitchen()})
.then(message => {console.log(message); return takeOutTrash()})
.then(message => {console.log(message); console.log("All chores completed successfully!")})
.catch(error => console.error(error))