const nameInput = document.getElementById('student-name');
const scoreInput = document.getElementById('student-score');
const addBtn = document.getElementById('add-btn');
const errorMsg = document.getElementById('error-msg');
const studentList = document.getElementById('student-list');
const emptyMsg = document.getElementById('empty-msg');
const totalStudents = document.getElementById('total-students');
const classAverage = document.getElementById('class-average');
const highestScore = document.getElementById('highest-score');
const lowestScore = document.getElementById('lowest-score');
const gradeFilter = document.getElementById('grade-filter');

let students = [];

// Calculate grade symbol
function getGrade(score){
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

// Validate input
function validateInputs(name, score) {
  if (name.trim() === '') {
    showError('Please enter a student name.')
    return false;
  }

  if (score === '' || isNaN(score) || score < 0 || score > 100) {
    showError('Please enter a valid score between 0 and 100.');
    return false;
  }
  return true;
}

// Show/Hide error
function showError(message) {
  errorMsg.textContent = message;
  error.classList.remove('hidden');
}

function clearError() {
  errorMsg.textContent = '';
  errorMsg.classList.add('hidden');
} 

// Add student
function addStudent() {
  const name = nameInput.value;
  const score = Number(scoreInput.value);

  if (!validateInputs(name, score)) return;

  clearError();

  const student = {
    id: Date.now(),
    name: name.trim(),
    score: score,
    grade: getGrade(score)
  };

  students.push(student);

  nameInput.value = '';
  scoreInput.value = '';
  nameInput.focus();

  renderList(students);
  updateStats();
}

// Render List 
function renderList(data) {
  studentList.innerHTML = '';

  if (data.length === 0) {
    emptyMsg.classList.remove('hidden');
    return;
  }

  emptyMsg.classList.add('hidden');

  data.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.score}</td>
      <td><span class="grade-badge grade-${student.grade}">${student.grade}</span></td>
    `;
    studentList.appendChild(row);
  });
}

// Update Stats
function updateStats() {
  if (students.length === 0) {
    totalStudents.textContent = '0';
    classAverage.textContent = '--';
    highestScore.textContent = '--';
    lowestScore.textContent = '--';
    return;
  }

  const scores = students.map(student => student.score);
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const highest = Math.max(...scores);
  const lowest = Math.min(...scores);

  totalStudents.textContent = students.length;
  classAverage.textContent = average.toFixed(1);
  highestScore.textContent = highest;
  lowestScore.textContent = lowest;
}

// Event Listeners
addBtn.addEventListener('click', addStudent);

nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addStudent();
});

scoreInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addStudent();
});

// Filter by Grade
gradeFilter.addEventListener('change', () => {
  const selected = gradeFilter.value;

  if (selected === 'all') {
    renderList(students);
  } else {
    const filtered = students.filter(student => student.grade === selected);
    renderList(filtered);
  }
});