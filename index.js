function person(age, name){
    this.age = age;
    this.name = name;
}
person.prototype.sayhello = function(){
    console.log("hello, my name is" +this.name);
};
const ali = new person("ali",22);
const sara = new person("sara",21);
ali.sayhello();
sara.sayhello();

2
function Car(brand,model){
    this.brand = brand;
    this.model = model;
}
Car.prototype.getdeatils = function (){
    return this.brand + " - " + this.model;
};
    const Car1 = new Car ("Toyota", "Corolla");
    const Car2 = new Car ("Honda", "Civic");

console.log(Car1.getdeatils());
console.log(Car2. getdeatils());

// promise
const mypromise= new Promise((reslove,reject) => {
    let success = true;
    if(success){
        reslove ("kam hogaya");
    }else{
        reject("error ayagag");
    }
});
mypromise
.then((result) =>{
    console.log("success:", result);
})
.catch((error) =>{
    console.log("fail:", error);
})

const fetchdata = new Promise((resolve, reject) => {
    let success= true;
    setTimeout(() =>{
        if (success){
            resolve ("data feteched")
        }else{
            reject("Error fetching data");
        }
    },3000);
});
fetchdata
.then (result => console.log(result))
.catch(error=> console.log (error))
.finally(()=> console.log ("done"));