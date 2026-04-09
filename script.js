(function() {
    // Get all form elements
    const form = document.getElementById('matrimonyForm');
    
    // Input fields
    const fullName = document.getElementById('fullName');
    const genderMale = document.getElementById('genderMale');
    const genderFemale = document.getElementById('genderFemale');
    const genderOther = document.getElementById('genderOther');
    const dob = document.getElementById('dob');
    const religion = document.getElementById('religion');
    const motherTongue = document.getElementById('motherTongue');
    const height = document.getElementById('height');
    const marital = document.getElementById('marital');
    const education = document.getElementById('education');
    const occupation = document.getElementById('occupation');
    const city = document.getElementById('city');
    const state = document.getElementById('state');
    const mobile = document.getElementById('mobile');
    const email = document.getElementById('email');
    const about = document.getElementById('about');

    // Error message spans
    const errFullName = document.getElementById('errorFullName');
    const errGender = document.getElementById('errorGender');
    const errDob = document.getElementById('errorDob');
    const errReligion = document.getElementById('errorReligion');
    const errMotherTongue = document.getElementById('errorMotherTongue');
    const errHeight = document.getElementById('errorHeight');
    const errMarital = document.getElementById('errorMarital');
    const errEducation = document.getElementById('errorEducation');
    const errOccupation = document.getElementById('errorOccupation');
    const errCity = document.getElementById('errorCity');
    const errState = document.getElementById('errorState');
    const errMobile = document.getElementById('errorMobile');
    const errEmail = document.getElementById('errorEmail');
    const errAbout = document.getElementById('errorAbout');

    const successDiv = document.getElementById('successMessage');
    const genderGroup = document.getElementById('genderGroup');

    // Helper function to clear error
    function clearError(input, errEl) {
        if (input) input.classList.remove('error');
        if (errEl) errEl.innerText = '';
    }

    // Helper function to set error
    function setError(input, errEl, message) {
        if (input) input.classList.add('error');
        if (errEl) errEl.innerText = message;
    }

    // Get selected gender
    function getSelectedGender() {
        if (genderMale.checked) return 'male';
        if (genderFemale.checked) return 'female';
        if (genderOther.checked) return 'other';
        return null;
    }

    // Calculate age from date of birth
    function calculateAge(birthDate) {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }

    // Main validation function
    function validateForm() {
        let isValid = true;

        // Validate full name
        const nameVal = fullName.value.trim();
        if (!nameVal) {
            setError(fullName, errFullName, 'Full name is required');
            isValid = false;
        } else if (nameVal.length < 3) {
            setError(fullName, errFullName, 'Name must have at least 3 characters');
            isValid = false;
        } else if (nameVal.length > 100) {
            setError(fullName, errFullName, 'Name is too long');
            isValid = false;
        } else {
            clearError(fullName, errFullName);
        }

        // Validate gender
        if (!getSelectedGender()) {
            errGender.innerText = 'Please select your gender';
            genderGroup.classList.add('error-group');
            isValid = false;
        } else {
            errGender.innerText = '';
            genderGroup.classList.remove('error-group');
        }

        // Validate date of birth
        if (!dob.value) {
            setError(dob, errDob, 'Date of birth is required');
            isValid = false;
        } else {
            const birthDate = new Date(dob.value);
            const age = calculateAge(birthDate);
            
            if (isNaN(birthDate.getTime())) {
                setError(dob, errDob, 'Please enter a valid date');
                isValid = false;
            } else if (age < 18) {
                setError(dob, errDob, 'You must be at least 18 years old');
                isValid = false;
            } else if (age > 100) {
                setError(dob, errDob, 'Please enter a valid date of birth');
                isValid = false;
            } else {
                clearError(dob, errDob);
            }
        }

        // Validate religion
        if (!religion.value) {
            setError(religion, errReligion, 'Please select your religion');
            isValid = false;
        } else {
            clearError(religion, errReligion);
        }

        // Validate mother tongue
        if (!motherTongue.value.trim()) {
            setError(motherTongue, errMotherTongue, 'Mother tongue is required');
            isValid = false;
        } else {
            clearError(motherTongue, errMotherTongue);
        }

        // Validate height
        const ht = parseInt(height.value);
        if (!height.value || isNaN(ht)) {
            setError(height, errHeight, 'Height is required');
            isValid = false;
        } else if (ht < 100 || ht > 250) {
            setError(height, errHeight, 'Height must be between 100 cm and 250 cm');
            isValid = false;
        } else {
            clearError(height, errHeight);
        }

        // Validate marital status
        if (!marital.value) {
            setError(marital, errMarital, 'Please select marital status');
            isValid = false;
        } else {
            clearError(marital, errMarital);
        }

        // Validate education
        if (!education.value.trim()) {
            setError(education, errEducation, 'Education field is required');
            isValid = false;
        } else {
            clearError(education, errEducation);
        }

        // Validate occupation
        if (!occupation.value.trim()) {
            setError(occupation, errOccupation, 'Occupation is required');
            isValid = false;
        } else {
            clearError(occupation, errOccupation);
        }

        // Validate city
        if (!city.value.trim()) {
            setError(city, errCity, 'City is required');
            isValid = false;
        } else {
            clearError(city, errCity);
        }

        // Validate state
        if (!state.value.trim()) {
            setError(state, errState, 'State is required');
            isValid = false;
        } else {
            clearError(state, errState);
        }

        // Validate mobile number (Indian format)
        const mobVal = mobile.value.trim();
        const mobileRegex = /^[6-9]\d{9}$/;
        if (!mobVal) {
            setError(mobile, errMobile, 'Mobile number is required');
            isValid = false;
        } else if (!mobileRegex.test(mobVal)) {
            setError(mobile, errMobile, 'Enter a valid 10-digit Indian mobile number');
            isValid = false;
        } else {
            clearError(mobile, errMobile);
        }

        // Validate email
        const emailVal = email.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal) {
            setError(email, errEmail, 'Email address is required');
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            setError(email, errEmail, 'Enter a valid email (e.g. name@domain.com)');
            isValid = false;
        } else {
            clearError(email, errEmail);
        }

        // Validate about section
        const aboutVal = about.value.trim();
        if (!aboutVal) {
            setError(about, errAbout, 'Please tell something about yourself');
            isValid = false;
        } else if (aboutVal.length < 20) {
            setError(about, errAbout, 'Minimum 20 characters required');
            isValid = false;
        } else if (aboutVal.length > 1000) {
            setError(about, errAbout, 'Maximum 1000 characters allowed');
            isValid = false;
        } else {
            clearError(about, errAbout);
        }

        return isValid;
    }

    // Submit button click handler
    document.getElementById('submitBtn').addEventListener('click', function(e) {
        e.preventDefault();
        const valid = validateForm();
        
        if (valid) {
            successDiv.classList.add('show');
            
            // Optional: Scroll to success message
            successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
            // You can also collect form data here
            const formData = {
                fullName: fullName.value.trim(),
                gender: getSelectedGender(),
                dob: dob.value,
                religion: religion.value,
                motherTongue: motherTongue.value.trim(),
                height: height.value,
                marital: marital.value,
                education: education.value.trim(),
                occupation: occupation.value.trim(),
                city: city.value.trim(),
                state: state.value.trim(),
                mobile: mobile.value.trim(),
                email: email.value.trim(),
                about: about.value.trim()
            };
            
            console.log('Valid form data:', formData);
        } else {
            successDiv.classList.remove('show');
        }
    });

    // Reset button handler
    document.getElementById('resetBtn').addEventListener('click', function(e) {
        e.preventDefault();
        form.reset();

        // Clear all error classes and messages
        const allInputs = [fullName, dob, religion, motherTongue, height, marital, 
                          education, occupation, city, state, mobile, email, about];
        allInputs.forEach(inp => {
            if (inp) inp.classList.remove('error');
        });

        genderGroup.classList.remove('error-group');

        const errorSpans = [errFullName, errGender, errDob, errReligion, errMotherTongue, 
                           errHeight, errMarital, errEducation, errOccupation, errCity, 
                           errState, errMobile, errEmail, errAbout];
        errorSpans.forEach(span => {
            if (span) span.innerText = '';
        });

        successDiv.classList.remove('show');
    });

    // Real-time validation on blur
    const blurFields = [fullName, dob, religion, motherTongue, height, marital, 
                       education, occupation, city, state, mobile, email, about];
    
    blurFields.forEach(field => {
        if (field) {
            field.addEventListener('blur', function() {
                validateForm();
                successDiv.classList.remove('show');
            });
        }
    });

    // Gender radio change handler
    [genderMale, genderFemale, genderOther].forEach(radio => {
        if (radio) {
            radio.addEventListener('change', function() {
                validateForm();
                successDiv.classList.remove('show');
            });
        }
    });

    // Hide success message on any input change
    form.addEventListener('input', function() {
        successDiv.classList.remove('show');
    });

    // Optional: Prevent form submission on Enter key
    form.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('submitBtn').click();
        }
    });

})();