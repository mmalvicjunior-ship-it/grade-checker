// Grade Checking Function
function checkGrade(mark) {
    if (typeof mark !== 'number' || isNaN(mark) || mark < 0 || mark > 100) {
        return { grade: "Invalid!", className: "grade-invalid" };
    }
    
    let grade, className;
    if (mark >= 80) {
        grade = "A";
        className = "grade-A";
    } else if (mark >= 70) {
        grade = "B";
        className = "grade-B";
    } else if (mark >= 60) {
        grade = "C";
        className = "grade-C";
    } else if (mark >= 50) {
        grade = "D";
        className = "grade-D";
    } else {
        grade = "F (Fail)";
        className = "grade-F";
    }
    return { grade, className };
}

// DOM Elements
open
function updateHistory(name, mark, gradeResult) {
    history.push({
        name: name || "Unknown",
        mark: mark,
        grade: gradeResult.grade,
        timestamp: new Date().toLocaleString()
    });
    if (history.length > 20) history.shift(); // Keep last 20 entries
    localStorage.setItem('gradeHistory', JSON.stringify(history));
    renderHistory();
}

function renderHistory() {
    if (history.length === 0) {
        historySection.classList.remove('show');
        return;
    }
    historySection.classList.add('show');
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <span>${item.name} - ${item.mark}%</span>
            <span style="font-weight: 600; color: #2d3436;">${item.grade}</span>
        </div>
    `).join('');
}

// Display Result
function displayResult() {
    const name = studentNameInput.value.trim() || "Anonymous";
    const mark = parseFloat(markInput.value);
    
    if (isNaN(mark) || mark < 0 || mark > 100) {
        displayName.textContent = name;
        displayMark.textContent = markInput.value || "Invalid";
        displayGrade.textContent = "Invalid Input";
        gradeBadge.textContent = "Invalid";
        gradeBadge.className = "grade-badge grade-invalid";
        resultCard.classList.add('show');
        return;
    }

    const result = checkGrade(mark);
    
    displayName.textContent = name;
    displayMark.textContent = mark;
    displayGrade.textContent = result.grade;
    gradeBadge.textContent = result.grade;
    gradeBadge.className = `grade-badge ${result.className}`;
    
    resultCard.classList.add('show');
    
    // Add to history
    updateHistory(name, mark, result);
}
const studentNameInput = document.getElementById('studentNameInput');
const markInput = document.getElementById('markInput');
const checkBtn = document.getElementById('checkBtn');
const resultCard = document.getElementById('resultCard');
const displayName = document.getElementById('displayName');
const displayMark = document.getElementById('displayMark');
const displayGrade = document.getElementById('displayGrade');
const gradeBadge = document.getElementById('gradeBadge');
const historySection = document.getElementById('historySection');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// History Management
let history = JSON.parse(localStorage.getItem('gradeHistory')) || [];

// Event Listeners
checkBtn.addEventListener('click', displayResult);

clearHistoryBtn.addEventListener('click', function() {
    history = [];
    localStorage.removeItem('gradeHistory');
    renderHistory();
});

// Enter key support
markInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        displayResult();
    }
});

studentNameInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        displayResult();
    }
});

// Auto-check on input change (with debounce)
let timeoutId;
markInput.addEventListener('input', function() {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(displayResult, 500);
});

// Load initial data
renderHistory();
setTimeout(displayResult, 100);