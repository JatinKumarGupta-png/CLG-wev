
let loginBtn = document.querySelector("#loginBtn");
let verifyBtn = document.querySelector("#verifyBtn");
let mobileBox = document.querySelector("#mobileBox");
let otpBox = document.querySelector("#otpBox");
let mobileInput = document.querySelector("#mobile");
let otpInput = document.querySelector("#otp");


mobileInput.addEventListener("input", function(){
    this.value = this.value.replace(/\D/g, '');
});

otpInput.addEventListener("input", function(){
    this.value = this.value.replace(/\D/g, '');
});


loginBtn.addEventListener("click", function(){
    var mobile = mobileInput.value;

    if(mobile.length === 10){
        mobileBox.style.display = "none";
        otpBox.style.display = "block";
    } else {
        alert("Enter valid 10 digit mobile number ");
    }
});



verifyBtn.addEventListener("click", function(){
    var otp = otpInput.value;

    if(otp.length === 6){
        alert("OTP Verified ");
    } else {
        alert("Enter valid 6 digit OTP ");
    }
});