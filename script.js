/* ============================================
   SCHOLARSHIP WEBSITE - JAVASCRIPT
   ============================================ */

// ============================================
// GLOBAL VARIABLES & CONFIGURATION
// ============================================

let currentPage = 1;
const totalPages = 4;
let formData = {};
let shareCount = 0;
const STORAGE_KEY = 'scholarshipFormData';
const SHARE_KEY = 'scholarshipShareCount';

// Mobile detection
const isMobile = () => window.innerWidth < 768;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    loadFormData();
    updateProgress();
});

function initializeApp() {
    // Load share count from localStorage
    const savedShareCount = localStorage.getItem(SHARE_KEY);
    if (savedShareCount) {
        shareCount = parseInt(savedShareCount);
        updateShareCount();
    }

    // Load any saved form data
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        formData = JSON.parse(savedData);
    }

    // Set up auto-save for form fields
    setupAutoSave();

    // Add fonts to head
    addGoogleFonts();
}

function addGoogleFonts() {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================

function setupEventListeners() {
    // Form submissions
    const basicForm = document.getElementById('basicDetailsForm');
    const academicForm = document.getElementById('academicDetailsForm');
    const personalForm = document.getElementById('personalQuestionsForm');

    if (basicForm) {
        basicForm.addEventListener('submit', (e) => e.preventDefault());
    }
    if (academicForm) {
        academicForm.addEventListener('submit', (e) => e.preventDefault());
    }
    if (personalForm) {
        personalForm.addEventListener('submit', handleFormSubmit);
    }

    // Terms & Conditions checkbox
    const agreeCheckbox = document.getElementById('agreeCheckbox');
    if (agreeCheckbox) {
        agreeCheckbox.addEventListener('change', toggleNextButton);
    }

    // Textarea character counters
    setupCharacterCounters();

    // Window resize for responsive updates
    window.addEventListener('resize', () => {
        updateProgress();
    });

    // Auto-save on input
    setupAutoSave();
}

// ============================================
// AUTO-SAVE FUNCTIONALITY
// ============================================

function setupAutoSave() {
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('change', saveFormData);
        input.addEventListener('input', saveFormData);
    });
}

function saveFormData() {
    // Collect all form data
    const allInputs = document.querySelectorAll('input, textarea, select');
    const formDataObj = {};

    allInputs.forEach(input => {
        if (input.type === 'radio') {
            if (input.checked) {
                formDataObj[input.name] = input.value;
            }
        } else if (input.type === 'checkbox') {
            formDataObj[input.id] = input.checked;
        } else {
            formDataObj[input.id || input.name] = input.value;
        }
    });

    formData = formDataObj;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    console.log('Form data auto-saved');
}

function loadFormData() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (!savedData) return;

    formData = JSON.parse(savedData);

    // Restore form values
    Object.keys(formData).forEach(key => {
        const input = document.getElementById(key) || document.querySelector(`[name="${key}"]`);
        if (input) {
            if (input.type === 'checkbox') {
                input.checked = formData[key];
            } else if (input.type === 'radio') {
                const radio = document.querySelector(`[name="${key}"][value="${formData[key]}"]`);
                if (radio) radio.checked = true;
            } else {
                input.value = formData[key];
            }
        }
    });
}

// ============================================
// PAGE NAVIGATION
// ============================================

function goToPage(pageNumber) {
    if (pageNumber < 1 || pageNumber > totalPages) return;

    // Hide current page
    const currentPageElement = document.getElementById(`page-${currentPage}`);
    if (currentPageElement) {
        currentPageElement.classList.remove('active');
    }

    // Show new page
    const newPageElement = document.getElementById(`page-${pageNumber}`);
    if (newPageElement) {
        newPageElement.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    currentPage = pageNumber;
    updateProgress();
}

function validateAndGoToPage(pageNumber) {
    if (currentPage === 2) {
        if (validatePage2()) {
            goToPage(pageNumber);
        }
    } else if (currentPage === 3) {
        if (validatePage3()) {
            goToPage(pageNumber);
        }
    }
}

// ============================================
// FORM VALIDATION
// ============================================

function validatePage2() {
    clearErrors();
    const form = document.getElementById('basicDetailsForm');
    let isValid = true;

    // Full Name
    const fullName = document.getElementById('fullName');
    if (!fullName.value.trim() || fullName.value.trim().length < 3) {
        showError('fullNameError', 'Please enter a valid full name (minimum 3 characters)');
        isValid = false;
    }

    // Father's Name
    const fatherName = document.getElementById('fatherName');
    if (!fatherName.value.trim()) {
        showError('fatherNameError', 'Please enter father\'s name');
        isValid = false;
    }

    // Mother's Name
    const motherName = document.getElementById('motherName');
    if (!motherName.value.trim()) {
        showError('motherNameError', 'Please enter mother\'s name');
        isValid = false;
    }

    // Mobile Number
    const mobileNumber = document.getElementById('mobileNumber');
    const mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobileNumber.value)) {
        showError('mobileNumberError', 'Please enter a valid 10-digit mobile number');
        isValid = false;
    }

    // Email
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }

    // State
    const state = document.getElementById('state');
    if (!state.value.trim()) {
        showError('stateError', 'Please enter your state');
        isValid = false;
    }

    // District
    const district = document.getElementById('district');
    if (!district.value.trim()) {
        showError('districtError', 'Please enter your district');
        isValid = false;
    }

    // School/College Name
    const schoolName = document.getElementById('schoolName');
    if (!schoolName.value.trim()) {
        showError('schoolNameError', 'Please enter your school/college name');
        isValid = false;
    }

    // Current Class
    const currentClass = document.getElementById('currentClass');
    if (!currentClass.value.trim()) {
        showError('currentClassError', 'Please enter your current class/course');
        isValid = false;
    }

    // Passing Year
    const passingYear = document.getElementById('passingYear');
    const currentYear = new Date().getFullYear();
    if (!passingYear.value || passingYear.value < currentYear) {
        showError('passingYearError', `Please enter a valid passing year (${currentYear} or later)`);
        isValid = false;
    }

    // Gender
    const genderChecked = document.querySelector('input[name="gender"]:checked');
    if (!genderChecked) {
        showError('genderError', 'Please select your gender');
        isValid = false;
    }

    // Board Category
    const boardCategoryChecked = document.querySelector('input[name="boardCategory"]:checked');
    if (!boardCategoryChecked) {
        showError('boardCategoryError', 'Please select a board category');
        isValid = false;
    }

    return isValid;
}

function validatePage3() {
    clearErrors();
    let isValid = true;

    // 10th Percentage
    const tenthPercentage = document.getElementById('tenthPercentage');
    if (!tenthPercentage.value || tenthPercentage.value < 0 || tenthPercentage.value > 100) {
        showError('tenthPercentageError', 'Please enter a valid percentage (0-100)');
        isValid = false;
    }

    // 12th Percentage
    const twelfthPercentage = document.getElementById('twelfthPercentage');
    if (!twelfthPercentage.value || twelfthPercentage.value < 0 || twelfthPercentage.value > 100) {
        showError('twelfthPercentageError', 'Please enter a valid percentage (0-100)');
        isValid = false;
    }

    // Subjects
    const subjects = document.getElementById('subjects');
    if (!subjects.value.trim()) {
        showError('subjectsError', 'Please enter the subjects you studied');
        isValid = false;
    }

    // Current Education
    const currentEducation = document.getElementById('currentEducation');
    if (!currentEducation.value.trim()) {
        showError('currentEducationError', 'Please enter your current education');
        isValid = false;
    }

    // Stream
    const stream = document.getElementById('stream');
    if (!stream.value) {
        showError('streamError', 'Please select your stream');
        isValid = false;
    }

    // Computer Knowledge
    const computerKnowledge = document.getElementById('computerKnowledge');
    if (!computerKnowledge.value) {
        showError('computerKnowledgeError', 'Please select your computer knowledge level');
        isValid = false;
    }

    // Skills
    const skills = document.getElementById('skills');
    if (!skills.value.trim()) {
        showError('skillsError', 'Please describe your skills');
        isValid = false;
    }

    return isValid;
}

function validatePage4() {
    clearErrors();
    let isValid = true;

    const textareas = [
        { id: 'whyLaptop', error: 'whyLaptopError', message: 'Please explain why you need a laptop' },
        { id: 'familyIncome', error: 'familyIncomeError', message: 'Please describe your family income' },
        { id: 'aboutYourself', error: 'aboutYourselfError', message: 'Please tell us about yourself' },
        { id: 'futureGoals', error: 'futureGoalsError', message: 'Please share your future goals' },
        { id: 'laptopImpact', error: 'laptopImpactError', message: 'Please explain how laptop will help your career' }
    ];

    textareas.forEach(item => {
        const textarea = document.getElementById(item.id);
        if (!textarea.value.trim() || textarea.value.trim().length < 20) {
            showError(item.error, item.message + ' (minimum 20 characters)');
            isValid = false;
        }
    });

    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');

        // Find and mark the input with error
        const inputId = elementId.replace('Error', '');
        const input = document.getElementById(inputId);
        if (input && input.tagName !== 'SPAN') {
            input.classList.add('error');
        }
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
    });

    const errorInputs = document.querySelectorAll('.form-input.error, .form-textarea.error');
    errorInputs.forEach(el => {
        el.classList.remove('error');
    });
}

// ============================================
// CHARACTER COUNTERS
// ============================================

function setupCharacterCounters() {
    const textareas = [
        'whyLaptop',
        'familyIncome',
        'aboutYourself',
        'futureGoals',
        'laptopImpact'
    ];

    textareas.forEach(id => {
        const textarea = document.getElementById(id);
        if (textarea) {
            textarea.addEventListener('input', (e) => {
                const countElement = document.getElementById(`${id}Count`);
                if (countElement) {
                    const count = e.target.value.length;
                    countElement.textContent = Math.min(count, 500);
                }
            });
        }
    });
}

// ============================================
// TERMS & CONDITIONS CHECKBOX
// ============================================

function toggleNextButton() {
    const checkbox = document.getElementById('agreeCheckbox');
    const button = document.getElementById('nextBtn1');

    if (button) {
        button.disabled = !checkbox.checked;
    }
}

// ============================================
// FORM SUBMISSION
// ============================================

function handleFormSubmit(e) {
    e.preventDefault();

    if (!validatePage4()) {
        return;
    }

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="btn-text">Submitting...</span>';

    // Collect all form data
    const finalFormData = collectAllFormData();

    // Simulate API call (replace with actual API/Firebase/Sheets integration)
    setTimeout(() => {
        submitApplication(finalFormData, submitBtn, originalText);
    }, 1500);
}

function collectAllFormData() {
    const data = {
        timestamp: new Date().toISOString(),
        applicationId: generateApplicationId(),
        basicDetails: {},
        academicDetails: {},
        personalQuestions: {}
    };

    // Basic Details
    data.basicDetails.fullName = document.getElementById('fullName').value;
    data.basicDetails.fatherName = document.getElementById('fatherName').value;
    data.basicDetails.motherName = document.getElementById('motherName').value;
    data.basicDetails.mobileNumber = document.getElementById('mobileNumber').value;
    data.basicDetails.email = document.getElementById('email').value;
    data.basicDetails.state = document.getElementById('state').value;
    data.basicDetails.district = document.getElementById('district').value;
    data.basicDetails.schoolName = document.getElementById('schoolName').value;
    data.basicDetails.currentClass = document.getElementById('currentClass').value;
    data.basicDetails.passingYear = document.getElementById('passingYear').value;
    data.basicDetails.gender = document.querySelector('input[name="gender"]:checked').value;
    data.basicDetails.boardCategory = document.querySelector('input[name="boardCategory"]:checked').value;

    // Academic Details
    data.academicDetails.tenthPercentage = document.getElementById('tenthPercentage').value;
    data.academicDetails.twelfthPercentage = document.getElementById('twelfthPercentage').value;
    data.academicDetails.subjects = document.getElementById('subjects').value;
    data.academicDetails.currentEducation = document.getElementById('currentEducation').value;
    data.academicDetails.stream = document.getElementById('stream').value;
    data.academicDetails.computerKnowledge = document.getElementById('computerKnowledge').value;
    data.academicDetails.skills = document.getElementById('skills').value;

    // Personal Questions
    data.personalQuestions.whyLaptop = document.getElementById('whyLaptop').value;
    data.personalQuestions.familyIncome = document.getElementById('familyIncome').value;
    data.personalQuestions.aboutYourself = document.getElementById('aboutYourself').value;
    data.personalQuestions.futureGoals = document.getElementById('futureGoals').value;
    data.personalQuestions.laptopImpact = document.getElementById('laptopImpact').value;

    return data;
}

function generateApplicationId() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `LAP-${timestamp}-${random}`;
}

function submitApplication(data, submitBtn, originalText) {
    // Here you would typically send data to:
    // 1. Google Sheets via Apps Script
    // 2. Firebase Firestore
    // 3. Your backend API
    // 4. EmailJS or similar service

    console.log('Application Data:', data);

    // For now, we'll save to localStorage and show success
    localStorage.setItem(`application-${data.applicationId}`, JSON.stringify(data));

    // Show success modal
    showSuccessModal(data.applicationId);

    // Reset button
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalText;
}

// ============================================
// SUCCESS MODAL
// ============================================

function showSuccessModal(applicationId) {
    const modal = document.getElementById('successModal');
    const idElement = document.getElementById('applicationId');

    if (idElement) {
        idElement.textContent = applicationId;
    }

    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function resetForm() {
    // Clear form data from localStorage
    localStorage.removeItem(STORAGE_KEY);

    // Reset all form fields
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        if (input.type === 'checkbox' || input.type === 'radio') {
            input.checked = false;
        } else {
            input.value = '';
        }
    });

    // Close modal
    closeModal();

    // Go back to page 1
    goToPage(1);

    // Clear checkbox agreement
    const agreeCheckbox = document.getElementById('agreeCheckbox');
    if (agreeCheckbox) {
        agreeCheckbox.checked = false;
        toggleNextButton();
    }

    // Clear form data object
    formData = {};

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function copyApplicationId() {
    const idElement = document.getElementById('applicationId');
    if (idElement) {
        const text = idElement.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const button = event.target;
            const originalText = button.textContent;
            button.textContent = 'Copied!';
            setTimeout(() => {
                button.textContent = originalText;
            }, 2000);
        });
    }
}

// ============================================
// WHATSAPP SHARING
// ============================================

function shareOnWhatsApp() {
    const message = `🎓 I just applied for the Free Laptop Scholarship Scheme! 🎉 If you're a student, you should apply too. Limited spots available! Check out: ${window.location.href}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    // Increment share count
    shareCount++;
    localStorage.setItem(SHARE_KEY, shareCount.toString());
    updateShareCount();
}

function updateShareCount() {
    const countElement = document.getElementById('shareCount');
    if (countElement) {
        countElement.textContent = shareCount;
    }
}

// ============================================
// PROGRESS BAR
// ============================================

function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        const progress = (currentPage / totalPages) * 100;
        progressBar.style.width = progress + '%';
    }
}

// ============================================
// FLOATING AD MANAGEMENT
// ============================================

function closeFloatingAd() {
    const floatingAd = document.getElementById('floatingAd');
    if (floatingAd) {
        floatingAd.style.display = 'none';
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ============================================
// FIREBASE INTEGRATION TEMPLATE
// ============================================

/**
 * Integration with Firebase Firestore
 * Uncomment and configure when ready to use
 * 
 * import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
 * import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
 * 
 * const firebaseConfig = {
 *     apiKey: "YOUR_API_KEY",
 *     authDomain: "YOUR_PROJECT.firebaseapp.com",
 *     projectId: "YOUR_PROJECT",
 *     storageBucket: "YOUR_PROJECT.appspot.com",
 *     messagingSenderId: "YOUR_SENDER_ID",
 *     appId: "YOUR_APP_ID"
 * };
 * 
 * const app = initializeApp(firebaseConfig);
 * const db = getFirestore(app);
 * 
 * async function submitToFirebase(data) {
 *     try {
 *         const docRef = await addDoc(collection(db, "applications"), data);
 *         console.log("Document written with ID: ", docRef.id);
 *         return docRef.id;
 *     } catch (error) {
 *         console.error("Error adding document: ", error);
 *     }
 * }
 */

// ============================================
// GOOGLE SHEETS INTEGRATION TEMPLATE
// ============================================

/**
 * Integration with Google Sheets via Apps Script
 * Setup Google Sheet with columns matching form fields
 * Deploy as web app and update SHEETS_URL
 * 
 * const SHEETS_URL = 'https://script.google.com/macros/d/YOUR_SCRIPT_ID/usercontent';
 * 
 * async function submitToGoogleSheets(data) {
 *     try {
 *         const response = await fetch(SHEETS_URL, {
 *             method: 'POST',
 *             body: JSON.stringify(data)
 *         });
 *         const result = await response.json();
 *         if (result.success) {
 *             console.log('Data saved to Google Sheets');
 *             return true;
 *         }
 *     } catch (error) {
 *         console.error('Error submitting to Google Sheets:', error);
 *     }
 * }
 */

// ============================================
// DEBUG / TESTING
// ============================================

// Uncomment to enable debug mode
// window.DEBUG = true;
// 
// function debugLog(...args) {
//     if (window.DEBUG) {
//         console.log('[DEBUG]', ...args);
//     }
// }

// ============================================
// EXPORT FOR MODULES
// ============================================

// If using modules, uncomment:
// export { goToPage, validateAndGoToPage, handleFormSubmit, shareOnWhatsApp };
