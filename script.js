// Grab the elements we need from the page
// We use querySelector to find elements by CSS selectors (class names here)
const dayInput = document.querySelector('.dd');      // the DD input box
const monthInput = document.querySelector('.mm');    // the MM input box
const yearInput = document.querySelector('.yyyy');   // the YYYY input box
const calcButton = document.querySelector('.calc-btn'); // the Calculate Age button
const resultBox = document.querySelector('.result'); // where we will show the result or errors

// A tiny helper: pad a number to 2 digits (e.g., 3 -> "03")
function pad2(num) {
    return String(num).padStart(2, '0');
}

// Check if a given year, month, day form a real calendar date.
// Example: Feb 30 is NOT valid, Feb 29 is only valid on leap years.
function isValidDate(y, m, d) {
    const date = new Date(y, m - 1, d);
    return (
        date.getFullYear() === y &&
        date.getMonth() === m - 1 &&
        date.getDate() === d
    );
}

// Calculate the age in years, months, and days from a birth date to today.
function calculateAge(birthYear, birthMonth, birthDay) {
    const today = new Date();

    let years = today.getFullYear() - birthYear;
    let months = today.getMonth() + 1 - birthMonth; // getMonth() is 0-11, so +1 makes it 1-12
    let days = today.getDate() - birthDay;

    // If days are negative, borrow days from previous month
    if (days < 0) {
        // Find the last day of the previous month
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
        months -= 1;
    }

    // If months are negative, borrow 12 months from years
    if (months < 0) {
        months += 12;
        years -= 1;
    }

    return { years, months, days };
}

// Show a message in the result box (success or error)
function showMessage(html, isError = false) {
    resultBox.innerHTML = html;
    resultBox.style.color = isError ? '#ff4d4f' : '#ffffff';
}

// When the button is clicked, read inputs, validate, and display the age
calcButton.addEventListener('click', () => {
    // Read numbers from the inputs. The unary "+" converts string -> number
    const d = +dayInput.value;
    const m = +monthInput.value;
    const y = +yearInput.value;

    // Basic checks: fields filled and in rough valid ranges
    if (!d || !m || !y) {
        showMessage('Please enter day, month, and year.', true);
        return;
    }
    if (m < 1 || m > 12) {
        showMessage('Month must be between 1 and 12.', true);
        return;
    }
    if (d < 1 || d > 31) {
        showMessage('Day must be between 1 and 31.', true);
        return;
    }
    if (y < 1900 || y > 2100) {
        showMessage('Year must be between 1900 and 2100.', true);
        return;
    }

    // Check if the date is a real calendar date (handles Feb and leap years correctly)
    if (!isValidDate(y, m, d)) {
        showMessage('Please enter a valid date (check day/month).', true);
        return;
    }

    // Prevent future birth dates
    const today = new Date();
    const birth = new Date(y, m - 1, d);
    if (birth > today) {
        showMessage('Birth date cannot be in the future.', true);
        return;
    }

    // Calculate the exact age parts
    const { years, months, days } = calculateAge(y, m, d);

    // Build a friendly message
    const formatted = `${pad2(d)}-${pad2(m)}-${y}`;
    showMessage(`Born on ${formatted}<br><strong>Age:</strong> ${years} years, ${months} months, ${days} days.`);
});

