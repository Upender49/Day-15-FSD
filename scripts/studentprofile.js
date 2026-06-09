let obj = JSON.parse(localStorage.getItem("obj"));
console.log(obj);
let dom = document.getElementById("data");
let content = `
    <div class="card-text fw-semibold p-2">Name : ${obj.name}</div>
    <div class="card-text fw-semibold p-2">Roll Number : ${obj.rollnumber}</div>
    <div class="card-text fw-semibold p-2">Branch : ${obj.branch}</div>
    <div class="card-text fw-semibold p-2">Email : ${obj.email}</div>
    <div class="card-text fw-semibold p-2">Mobile Number : ${obj.phonenumber}</div>
    <div class="card-text fw-semibold p-2">DOB : ${obj.dob}</div>
    <div class="card-text fw-semibold p-2">Address : ${obj.address}</div>
`;
dom.innerHTML = content;
