    document.getElementById('signupForm').onsubmit = function(e) {
            e.preventDefault();
            const username = document.getElementById('first-name-input').value;
            const email = document.getElementById('email-input').value;
            const password = document.getElementById('password-input').value;
            const confirmpassword = document.getElementById('confirm-password-input').value;
            const error_message = document.getElementById('error-message').value;

    if (username &&  email &&  password  && confirm_password_input) {
                document.getElementById('error-message').innerHTML = 'All fields are required!';
                return;
            }

    if (username === '' || username == null) {
        document.getElementById('error-message').innerHTML = 'Username is required';
        return;
    }

    if (email === '' || email == null) {
         document.getElementById('error-message').innerHTML = 'email is required';
        return;
    }

    if (password === '' || password == null) {
        document.getElementById('error-message').innerHTML = 'password is required';
        return;
    }

    if (confirmpassword === '' || confirmpassword == null) { 
        document.getElementById('error-message').innerHTML = 'confirm password is required';
        return;
    }
    if(password.length <8){ 
        document.getElementById('error-message').innerHTML = 'password must be greater than 8 digit';
        return;
    }

    if( password !== confirmpassword){
        document.getElementById('error-message').innerHTML = 'password and confirm password should be equal';
        return;
    }

            window.location.href = 'S_login.html';
        };