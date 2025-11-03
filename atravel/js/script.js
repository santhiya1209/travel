/*enquiry*/
document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Prevent the default form submission for demonstration purposes
    event.preventDefault();

    // Simple client-side validation
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Check if required fields are filled
    if (firstName === '' || lastName === '' || email === '' || subject === '' || message === '') {
        alert('Please fill in all required fields.');
        return;
    }

    // You can add more complex validation here, e.g., email format
    
    // If validation passes, you can proceed with form submission
    // For this example, we'll just log the data and show a success message
    console.log('Form Submitted!');
    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    console.log('Email:', email);
    console.log('Phone:', document.getElementById('phone').value.trim());
    console.log('Subject:', subject);
    console.log('Message:', message);
    
    alert('Thank you for your message! We will get back to you shortly.');

    // Reset the form after successful submission
    this.reset();
});

/*profile*/
document.addEventListener('DOMContentLoaded', () => {
    const openPopupBtn = document.getElementById('openPopupBtn');
    const popupOverlay = document.getElementById('accountPopup');
    const closeBtn = document.querySelector('.close-btn');

    // Function to open the popup
    function openPopup() {
        popupOverlay.style.display = 'flex';
        // Add a class for animation after a slight delay
        setTimeout(() => {
            popupOverlay.classList.add('active');
        }, 10);
    }

    // Function to close the popup
    function closePopup() {
        popupOverlay.classList.remove('active');
        // Hide the popup after the animation finishes
        setTimeout(() => {
            popupOverlay.style.display = 'none';
        }, 300);
    }

    // Open popup when the trigger button is clicked
    openPopupBtn.addEventListener('click', openPopup);

    // Close popup when the 'x' button is clicked
    closeBtn.addEventListener('click', closePopup);

    // Close popup if the user clicks outside the content
    popupOverlay.addEventListener('click', (e) => {
        if (e.target === popupOverlay) {
            closePopup();
        }
    });
}); 

/*personal*/
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('profile-form');
    const updateButton = document.getElementById('update-btn');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevents the form from reloading the page

        // In a real-world application, you would collect form data and send it to a server
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            gender: document.getElementById('gender').value
        };

        console.log('Form Submitted!', formData);
        alert('Changes updated successfully!');
    });
});
/*password.html*/
document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('password-form');
    const passwordList = document.getElementById('password-list');

    let passwords = JSON.parse(localStorage.getItem('passwords')) || [];

    function savePasswords() {
        localStorage.setItem('passwords', JSON.stringify(passwords));
    }

    function renderPasswords() {
        passwordList.innerHTML = '';
        passwords.forEach((item, index) => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <div>
                    <strong>Website:</strong> <span>${item.website}</span><br>
                    <strong>Username:</strong> <span>${item.username}</span><br>
                    <strong>Password:</strong> <span>${item.password}</span>
                </div>
                <button data-index="${index}">Delete</button>
            `;
            passwordList.appendChild(listItem);
        });
    }

    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const website = document.getElementById('website').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        passwords.push({ website, username, password });
        savePasswords();
        renderPasswords();

        passwordForm.reset();
    });

    passwordList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const index = e.target.dataset.index;
            passwords.splice(index, 1);
            savePasswords();
            renderPasswords();
        }
    });

    renderPasswords();
});