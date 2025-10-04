// Check if the user is logged in
if (localStorage.getItem('isLoggedIn') === 'true') {
    // If logged in, show the Post Ad form and hide the Login form
    document.getElementById('loginFormContainer').style.display = 'none';
    document.getElementById('postAdContainer').style.display = 'block';
}

// Handle the Login form submission
document.getElementById('loginForm').addEventListener('submit', function (event) {
    event.preventDefault();

    let username = document.getElementById('username').value;
    let password = document.getElementById('password').value;

    // Fake login validation (for demonstration purposes)
    if (username === 'ahad' && password === '123') {
        // Store the login status in localStorage
        localStorage.setItem('isLoggedIn', 'true');

        // Switch to the Post Ad form
        document.getElementById('loginFormContainer').style.display = 'none';
        document.getElementById('postAdContainer').style.display = 'block';
    } else {
        document.getElementById('error-message').innerText = 'Invalid username or password.';
    }
});

// Handle the Post Ad form submission
document.getElementById('postAdForm').addEventListener('submit', function (event) {
    event.preventDefault();

    let title = document.getElementById('title').value;
    let description = document.getElementById('description').value;
    let price = document.getElementById('price').value;
    let category = document.getElementById('category').value;
    let imageFile = document.getElementById('image').files[0];

    if (imageFile) {
        const reader = new FileReader();
        reader.onloadend = function () {
            const imageUrl = reader.result;

            // Create the posted ad element
            const postedAdContainer = document.getElementById('postedAdsContainer');
            const postedAd = document.createElement('div');
            postedAd.classList.add('posted-ad');

            // Create the ad content
            postedAd.innerHTML = `
                <img src="${imageUrl}" alt="${title}">
                <h3>${title}</h3>
                <p>${description}</p>
                <p class="price">$${price}</p>
                <p><strong>Category:</strong> ${category}</p>
            `;

            // Append the new ad to the posted ads container
            postedAdContainer.appendChild(postedAd);

            // Reset the form
            document.getElementById('postAdForm').reset();
        };
        reader.readAsDataURL(imageFile);
    } else {
        alert('Please upload an image!');
    }
});

// Handle Logout
document.getElementById('logoutBtn').addEventListener('click', function () {
    // Clear the login status from localStorage
    localStorage.removeItem('isLoggedIn');

    // Hide the Post Ad form and show the Login form
    document.getElementById('postAdContainer').style.display = 'none';
    document.getElementById('loginFormContainer').style.display = 'block';
});
