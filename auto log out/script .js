let timeout;
        function starttimer() {
            clearTimeout(logoutTimer);
            document.getElementById('status').innerText = 'status: Active';
            logoutTimer = setTimeout(() => {
                logout();
            }, 10000); // 10 seconds of inactivity 
        }
// detect user activity
       document.addEventListener('mousemove', starttimer);
       document.addEventListener('keydown', starttimer);
       document.addEventListener('click', starttimer);  
         starttimer(); // start the timer when the page loads   

        function logout() {
            document.getElementById('status').innerText = 'status: Inactive - Logged Out';
            alert('You have been logged out due to inactivity.');
            // Here you can add code to redirect to a logout page or perform other actions
        }