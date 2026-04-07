function validateForm() {
    let error_count = 0;
    let nameBox = document.getElementById('name');
    let phoneBox = document.getElementById('phone');
    let addressBox = document.getElementById('address');
    let emailBox = document.getElementById('email');
    let dobBox = document.getElementById('dob');
    let countryBox = document.getElementById('country');
    let genderMale = document.getElementById('male');
    let genderFemale = document.getElementById('female');
    if (nameBox.value.trim() == '') {
        document.getElementById('error_name').innerText = 'Enter name';
        error_count++;
    } else {
        document.getElementById('error_name').innerText = '';
    }
    if (phoneBox.value.trim() == '') {
        document.getElementById('error_phone').innerText = 'Enter phone';
        error_count++;
    } else {
        document.getElementById('error_phone').innerText = '';
    }
    if (addressBox.value.trim() == '') {
        document.getElementById('error_address').innerText = 'Enter address';
        error_count++;
    } else {
        document.getElementById('error_address').innerText = '';
    }
    if (emailBox.value.trim() == '') {
        document.getElementById('error_email').innerText = 'Enter email';
        error_count++;
    } else {
        document.getElementById('error_email').innerText = '';
    }
    if (dobBox.value == '') {
        document.getElementById('error_dob').innerText = 'Select DOB';
        error_count++;
    } else {
        document.getElementById('error_dob').innerText = '';
    }
    if (genderMale.checked == false && genderFemale.checked == false) {
        document.getElementById('error_gender').innerText = 'Select gender';
        error_count++;
    } else {
        document.getElementById('error_gender').innerText = '';
    }
    if (countryBox.value == '') {
        document.getElementById('error_country').innerText = 'Select country';
        error_count++;
    } else {
        document.getElementById('error_country').innerText = '';
    }
    if (error_count > 0) {
        return false;
    }
}