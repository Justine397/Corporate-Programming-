function validateForm() {
    const firstNameEl = document.getElementById('firstName');
    const middleNameEl = document.getElementById('middleName');
    const lastNameEl = document.getElementById('lastName');
    const emailEl = document.getElementById('email');
    const contactNumEl = document.getElementById('contactNum');
    const idNumEl = document.getElementById('idNum');
    const batchEl = document.getElementById('batch');
    const techEl = document.getElementById('tech');

    const firstName = firstNameEl.value.trim();
    const middleName = middleNameEl.value.trim();
    const lastName = lastNameEl.value.trim();
    const email = emailEl.value.trim();
    const contactNum = contactNumEl.value.trim();
    const idNum = idNumEl.value.trim();
    const batch = batchEl.value.trim();
    const tech = techEl.value;

    const namePattern = /^[A-Za-z\s\-']+$/;            
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    const contactPattern = /^0\d{10}$/;                
    const batchPattern = /^\d+$/;                    
    const idPattern = /^DIET-\d{2}-\d+$/i;           

    [firstNameEl, lastNameEl, emailEl, contactNumEl, idNumEl, batchEl, techEl].forEach(el => el.classList.remove('input-error'));

    if (!firstName || !namePattern.test(firstName)) {
        firstNameEl.classList.add('input-error');
        alert("Please enter a valid first name (letters only).");
        return false;
    }

    if (!lastName || !namePattern.test(lastName)) {
        lastNameEl.classList.add('input-error');
        alert("Please enter a valid last name (letters only).");
        return false;
    }

    if (!email || !emailPattern.test(email)) {
        emailEl.classList.add('input-error');
        alert("Please enter a valid email address.");
        return false;
    }

    if (!contactNum || !contactPattern.test(contactNum)) {
        contactNumEl.classList.add('input-error');
        alert("Contact number must start with 0 and be exactly 11 digits.");
        return false;
    }

    if (!idNum || !idPattern.test(idNum)) {
        idNumEl.classList.add('input-error');
        alert("ID number must follow the format: DIET-12-345");
        return false;
    }

    if (!batch || !batchPattern.test(batch)) {
        batchEl.classList.add('input-error');
        alert("Batch must contain only digits.");
        return false;
    }

    if (!tech) {
        techEl.classList.add('input-error');
        alert("Please select a technology.");
        return false;
    }

    const fullName = `${firstName} ${middleName ? middleName + ' ' : ''}${lastName}`;
    const message =
`✅ Registration Successful!

👤 Name: ${fullName}
📧 Email: ${email}
📱 Contact No.: ${contactNum}
🆔 ID No.: ${idNum}
📆 Batch: ${batch}
💼 Technology: ${tech}`;

    alert(message);
    return false;
}
