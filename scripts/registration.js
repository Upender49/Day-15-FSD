document.getElementById("btn").addEventListener("click", validate);
function validate(event) {
  event.preventDefault();
  console.log("heo");
  let name = document.getElementById("name").value;
  let err = document.getElementById("err-1");
  let nameregex = /^[A-Za-z ]{3,50}$/;
  if (!nameregex.test(name)) {
    err.innerHTML = "The entered string is size of " + name.length;
    console.log("error");
  } else {
    err.innerHTML = "";
  }

  // rolllnumber
  let roll = document.getElementById("rollnumber").value;
  err = document.getElementById("err-2");
  let rollregex = /^[A-Za-z0-9]{10}$/;
  if (!rollregex.test(roll)) {
    err.innerHTML = "The entered wrong roll number";
    console.log("error");
  } else {
    err.innerHTML = "";
  }
  // email
  let email = document.getElementById("email").value;
  err = document.getElementById("err-3");
  let emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailregex.test(email)) {
    err.innerHTML = "The entered wrong email";
    console.log("error");
  } else {
    err.innerHTML = "";
  }
  // mobile number
  let mobile = document.getElementById("mobilenumber").value;
  err = document.getElementById("err-4");
  let mobileregex = /^(6|7|8|9)[0-9]{9}$/;
  if (!mobileregex.test(mobile)) {
    err.innerHTML = "The entered wrong phone number";
    console.log("error");
  } else {
    err.innerHTML = "";
  }

  // gender
  let gender = document.querySelector('input[name = "gender"]:checked');
  err = document.getElementById("err-5");
  if (gender == null) {
    err.innerHTML = "select any one option";
  }
  // branch
  let branch = document.getElementById("branch").value;
  err = document.getElementById("err-7");
  if (branch === "") {
    err.innerHTML = "select any one bracnch";
  }
  //dob
  let dob = document.getElementById("dob").value;
  err = document.getElementById("err-8");
  if (dob === "") {
    err.innerHTML = "please select dob";
  }
  let birthDate = new Date(dob);
  let today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  console.log(age);
  if (age < 16) {
    err.innerHTML = "you are not eligible man please go to home";
  } else err.innerHTML = "";

  // address
  let addressRegex = /^[A-Za-z0-9\s,\/-]{10,200}$/;
  let address = document.getElementById("address").value.trim();
  let err9 = document.getElementById("err-9");

  if (!addressRegex.test(address)) {
    err9.innerHTML =
      "Address should be 10-200 characters and contain only letters, numbers, / , -";
  } else {
    err9.innerHTML = "";
  }
  //photo
  //   let photo = document.getElementById("photo");
  //   err = document.getElementById("err-10");
  //   if (photo.files.length == 0) {
  //     err.innerHTML = "you are not eligible man please go to home";
  //   } else {
  //     let file = photo.files[0];
  //
  //     let allowedTypes = ["image/jpeg", "image/jpg", "image/png"];
  //
  //     if (!allowedTypes.includes(file.type)) {
  //       err10.innerHTML = "Only JPG, JPEG and PNG files are allowed";
  //     } else if (file.size > 2 * 1024 * 1024) {
  //       err10.innerHTML = "File size should not exceed 2 MB";
  //     } else {
  //       err10.innerHTML = "";
  //     }
  //   }
  let obj = {
    name : name,
    rollnumber : roll,
    email : email,
    phonenumber : mobile,
    gender : gender,
    branch : branch,
    dob : dob,
    address : address
  }
  localStorage.setItem("obj",JSON.stringify(obj));
  document.getElementsByClassName("main").innerHTML="Form Submitted"
  // savedata();
}
function savedata() {
  //localStorage.setItem("photo", photo);
}
