// SELECTORS
const input = document.getElementById('password');
const inputIcon = document.querySelector('.input_icon');
const passwordStrength = document.getElementById('password-strength');

// PATHS TO YOUR IMAGES
// Change these if your files are named differently
const checkIcon = 'assets/check.png';
const uncheckIcon = 'assets/uncheck.png';

// TOGGLE PASSWORD VISIBILITY
inputIcon.addEventListener('click', (e) => {
    e.preventDefault();
    const isPassword = input.getAttribute('type') === 'password';
    input.setAttribute('type', isPassword ? 'text' : 'password');
    // Ensure you have eye assets or remove this toggle logic if not needed
    inputIcon.setAttribute(
        'src',
        isPassword ? 'assets/eye_off.png' : 'assets/eye.png'
    );
});

// EVENT LISTENER
input.addEventListener('input', function () {
    let pass = input.value;
    checkStrength(pass);
});

// DEFINED RULES
// We map the HTML class to a Regex pattern
const rules = [
    {
        className: 'rule-case',
        pattern: /([a-z].*[A-Z])|([A-Z].*[a-z])/ // Lowercase & Uppercase
    },
    {
        className: 'rule-number',
        pattern: /\d/ // Contains a digit
    },
    {
        className: 'rule-special',
        pattern: /[^a-zA-Z0-9]/ // Special char (anything not letter or number)
    },
    {
        className: 'rule-length',
        pattern: /^.{8,}$/ // Min 8 chars
    }
];

function checkStrength(password) {
    let strength = 0;

    // Loop through rules to check regex and update icons
    rules.forEach(rule => {
        const liElement = document.querySelector(`.${rule.className}`);
        const imgElement = liElement.querySelector('img');
        
        // Check if password matches the rule pattern
        if (rule.pattern.test(password)) {
            // Rule Met: Change Icon to Check, increment strength
            imgElement.src = checkIcon;
            strength++;
        } else {
            // Rule Failed: Change Icon to X
            imgElement.src = uncheckIcon;
        }
    });

    // Update Progress Bar
    updateProgressBar(strength);
}

function updateProgressBar(strength) {
    // Calculate percentage (0 to 100)
    // strength is number of rules passed (0 to 4)
    const totalRules = rules.length;
    const percentage = (strength / totalRules) * 100;

    // Update width
    passwordStrength.style.width = `${percentage}%`;

    // Reset classes
    passwordStrength.className = 'progress-bar';

    // Apply color based on strength count
    if (strength === 0) {
        // No width, no color needed (or keep default)
    } else if (strength < 3) {
        passwordStrength.classList.add('progress-bar-danger'); // Red
    } else if (strength === 3) {
        passwordStrength.classList.add('progress-bar-warning'); // Yellow
    } else if (strength === 4) {
        passwordStrength.classList.add('progress-bar-success'); // Green
    }
}