
/*let num = Math.random() * 10+1;
let randNum = Math.floor(num);
console.log(randNum);

 //let guess = document.getElementById("txtGuess").value;

const customerList = [];

customerList.push(1);
customerList.push(2);
customerList.push(3);

let revAr = customerList.reverse();
//console.log(revAr);

const products = [
  { name: "Product 1", inStock: true },
  { name: "Product 2", inStock: false },
  { name: "Product 3", inStock: true },
  { name: "Product 4", inStock: false },
  { name: "Product 5", inStock: true }
];

let inStockItems = products.filter(
  function (product) {
    return productFilter(product);

}
)

function productFilter(product) {
  return product.inStock === true;
}

console.log(inStockItems);

products.forEach(product => console.log(product));

const letterList = ["B", "A", "D", "C", "E"];
let sortAr = letterList.toSorted();

console.log(sortAr);

const employeeSalary = [1000, 2000, 3000, 4000, 5000];

let doubledSalaries = employeeSalary.map(salary => salary * 2);
console.log(doubledSalaries);

const studentList =[
{id: 1, name: "John", age: 20},
{id: 2, name: "Jane", age: 22},
{id: 3, name: "Bob", age: 19} 
]

let student = studentList.find(student => student.age===19);
console.log(student);

fetch("js/customers.json").then(response => response.json()).then(data => {
  console.log(data);
});*/

//localStorage.clear()

//localStorage.setItem("name","nimal");
//localStorage.setItem("name","ranil");

//localStorage.clear();

/*let customer={
  name:"kamal",
  age:12,
  isActive:true
}

let stringCustomer = JSON.stringify(customer);

localStorage.setItem("customer",stringCustomer);

let retCustomer = localStorage.getItem("customer");

let jsonCustomer = JSON.parse(retCustomer);

console.log(jsonCustomer);

console.log("Hii");



  
const customerList =[];

function btnAddCustomerOnAction(){
    let customer = {
        id:document.getElementById("txtCustomerId").value,
        name:document.getElementById("txtCustomerName").value,
        age:document.getElementById("txtCustomerAge").value,
        address:document.getElementById("txtCustomerAddress").value
    }
    console.log(customer);

    customerList.push(customer);

    console.log(customerList);

  let customerList = JSON.parse(localStorage.setItem("customerList"));

   localStorage.getItem("customerList".JSON.stringify(customerList));
  


    
    



  }

function btnSearchByIdOnAction(){

  }

function btnDeleteByIdOnAction(){
  let customerList = JSON.parse(localStorage.getItem("customerList"));

  let customerId = document.getElementById("txtCustomerId").value;

  let index = customerList.findIndex(customer =>{
    return customer.id === customerId;
  })

  customerList.splice(index.1);

  localStorage.getItem("customerList".JSON.stringify(customerList));

  console.log(customerList);
  

}

function btnUpdateByIdOnAction(){

}

function btnClearStorageOnAction(){

}

function btnLoadTableOnAction(){

}

const apiKey = "749afb8909ae4d3fb4d71252262507"

const baseUrl = " http://api.weatherapi.com/v1"

fetch(`${baseUrl}/current.json?key=${apiKey}&q=panadura`).then(res=>res.json()).then(data=>{
    console.log(data);

    document.getElementById("contentSection").innerHTML=`
                <div>
                <h1>${data.current.condition.text}</h1>
                <h1>${data.location.name}</h1>
                <img src="${data.current.condition.icon}" alt>
                <p>${data.location.country}</p>
                <p>${data.current.temp_c}</p>
            </div>
    `
    
})

function btnSearchOnAction(){
    let txtUserSearchValue = document.getElementById("txtSearch").value;
    fetch(`${baseUrl}/current.json?key=${apiKey}&q=${txtUserSearchValue}`).then(res=>res.json()).then(data=>{
    console.log(data);

    document.getElementById("contentSection").innerHTML=`
                <div>
                <h1>${data.current.condition.text}</h1>
                <h1>${data.location.name}</h1>
                <img src="${data.current.condition.icon}" alt>
                <p>${data.location.country}</p>
                <p>${data.current.temp_c}</p>
            </div>
    `
    
})

}

navigator.geolocation.getCurrentPosition((position)=>{;

console.log(position);

console.log(position.coords.latitude);
console.log(position.coords.longitude);

});
*/

const contactForm = document.getElementById('contact-form');
const contactIdInput = document.getElementById('contact-id');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const addContactInput = document.getElementById('add-contact');
const contactList = document.getElementById('contact-list');

let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

function renderContacts(filterText = '') {
    contactList.innerHTML = '';
}






  
