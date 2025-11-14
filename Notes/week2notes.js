/*
while loop
do..while
for loop
for....of loop ---> with arrays
for...in loop --> objects
object.keys()-->puts the objects keys into an array
object.values()-->puts the values into an array
object.entries()-->puts key values pairs into a nested array
*/

//for..in

let user = {
    name: "Calvin",
    surname: "Hart",
    age: 66,
    email: "CalvinHart@email.com"
};
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));


//console.log(user.name);
//console.log(user["age"]);


for(let key in user){

    if(user[key] === "calvin"){
        console.log(user[key])
    }
    console.log(`${key} -> ${user[key]}`);//can not use .notation
    //user[key] = user[name] -> user[age] -> user[email]
};

//break statement ---> stops that scope

for(let i = 0; i < 10; i++){
    if(i === 4){
        continue;
    };
    console.log(i);
}


//continue ---> skips


