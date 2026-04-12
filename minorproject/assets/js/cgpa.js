// cgpa.js - SGPA / CGPA Calculator feature

document.addEventListener('DOMContentLoaded', () => {
    const cgpaContainer = document.getElementById('cgpa-calculator');
    if (!cgpaContainer) return;

    const tbody = document.getElementById('cgpa-body');
    const addSubjectBtn = document.getElementById('add-subject-btn');
    const calcCgpaBtn = document.getElementById('calc-cgpa-btn');
    const resultDiv = document.getElementById('cgpa-result');
    const finalGpaText = document.getElementById('final-cgpa');

    // Grade points mapping (Standard 10-point scale)
    const gradePoints = {
        'O': 10,
        'A+': 9,
        'A': 8,
        'B+': 7,
        'B': 6,
        'C': 5,
        'P': 4,
        'F': 0
    };

    let subjectCount = 0;

    // Add initial rows
    for (let i = 0; i < 4; i++) {
        addSubjectRow();
    }

    function addSubjectRow() {
        subjectCount++;
        const tr = document.createElement('tr');
        tr.id = `subject-row-${subjectCount}`;
        
        tr.innerHTML = `
            <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">
                <input type="text" class="form-control subject-name" placeholder="Subject ${subjectCount}">
            </td>
            <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">
                <input type="number" class="form-control subject-credit" min="1" max="10" placeholder="e.g. 3">
            </td>
            <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color);">
                <select class="form-control subject-grade" style="appearance: auto;">
                    <option value="" disabled selected>Grade</option>
                    <option value="O">O (10)</option>
                    <option value="A+">A+ (9)</option>
                    <option value="A">A (8)</option>
                    <option value="B+">B+ (7)</option>
                    <option value="B">B (6)</option>
                    <option value="C">C (5)</option>
                    <option value="P">P (4)</option>
                    <option value="F">F (0)</option>
                </select>
            </td>
            <td style="padding: 0.5rem; border-bottom: 1px solid var(--border-color); text-align: center;">
                <button type="button" class="btn delete-row-btn" style="padding: 5px; color: var(--text-secondary); background: none; border: none;">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </td>
        `;

        // Delete button listener
        tr.querySelector('.delete-row-btn').addEventListener('click', () => {
            if (tbody.children.length > 1) {
                tr.remove();
            } else {
                alert("You must have at least one subject.");
            }
        });

        tbody.appendChild(tr);
    }

    function calculateGPA() {
        const rows = tbody.querySelectorAll('tr');
        let totalCredits = 0;
        let totalPoints = 0;
        let hasValidInput = false;

        rows.forEach(row => {
            const creditInput = row.querySelector('.subject-credit').value;
            const gradeSelect = row.querySelector('.subject-grade').value;

            if (creditInput && gradeSelect) {
                const credits = parseFloat(creditInput);
                const gradePt = gradePoints[gradeSelect];

                if (!isNaN(credits) && credits > 0) {
                    totalCredits += credits;
                    totalPoints += (credits * gradePt);
                    hasValidInput = true;
                }
            }
        });

        if (!hasValidInput) {
            alert("Please enter credits and select grades for at least one subject.");
            return;
        }

        const gpa = totalPoints / totalCredits;
        
        // Display Result
        resultDiv.style.display = 'block';
        finalGpaText.textContent = gpa.toFixed(2);
        
        // Color code GPA
        if (gpa >= 8.5) {
            finalGpaText.style.color = 'var(--success-color)';
        } else if (gpa >= 7.0) {
            finalGpaText.style.color = 'var(--primary-color)';
        } else if (gpa >= 5.0) {
            finalGpaText.style.color = 'var(--warning-color)';
        } else {
            finalGpaText.style.color = 'var(--danger-color)';
        }
    }

    addSubjectBtn.addEventListener('click', addSubjectRow);
    calcCgpaBtn.addEventListener('click', calculateGPA);
});
