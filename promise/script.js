function getuserfromserver() {
    return new Promise((resolve, reject) => {
       console.log("Fetching user from server...");
         setTimeout(() => {
            const success = true; // Simulate success or failure
            if (success) {
                resolve({ id: 1, name: 'thivya',role:"student" });
            } else {
                reject('Error fetching user data');
            }
        }, 2000); // Simulate 2 seconds server response time
    });
}
// using the promise
getuserfromserver()
  .then(user => { 
    console.log( "user loaded:", user);
    console.log( "Welcome",user.name);
  })
.catch(error => {
    console.log("error:",error);
});
 

// async await version
async function showUser() { 
         console.log("user loaded ...");
            const user = await getuserfromserver();
            console.log("user loaded:", user);
            console.log("Welcome", user.name);

}
showUser();