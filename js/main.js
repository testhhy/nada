// ---------- كلاس الطالب ----------
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  get name() { return this.#name; }
  set name(value) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new Error("اسم الطالب مطلوب");
    }
    this.#name = value.trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = toValidNumber(value, "الدرجة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = toValidNumber(value, "الدرجة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = toValidNumber(value, "الدرجة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = toValidNumber(value, "نسبة الحضور"); }

  average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

function toValidNumber(value, label) {
  if (value === "" || value === null || value === undefined) {
    throw new Error("حقل (" + label + ") مش ممكن يفضل فاضي");
  }
  const num = Number(value);
  if (isNaN(num)) {
    throw new Error("(" + label + ") لازم تتكتب بالأرقام");
  }
  if (num < 0 || num > 100) {
    throw new Error("(" + label + ") لازم تكون بين 0 و 100");
  }
  return num;
}

// ---------- البيانات ----------
let studentsList = [];

// ---------- عناصر الشاشة ----------
const inputName = document.getElementById("studentName");
const inputG1 = document.getElementById("grade1");
const inputG2 = document.getElementById("grade2");
const inputG3 = document.getElementById("grade3");
const inputAtt = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");
const countLabel = document.getElementById("countLabel");

// ---------- عرض الطلاب كروت ----------
function barClass(avg) {
  if (avg >= 50) return "bar-ok";
  if (avg >= 40) return "bar-weak";
  return "bar-fail";
}

function showStudents() {
  countLabel.textContent = studentsList.length + " طالب";

  let html = "";
  studentsList.forEach(function (student) {
    const avg = student.average();
    html += `
      <div class="col-md-6 col-xl-4">
        <div class="s-card">
          <h3>${student.name}</h3>
          <div class="bar-track">
            <div class="bar-fill ${barClass(avg)}" style="width: ${avg}%"></div>
          </div>
          <div class="s-meta">
            <span>المتوسط: <b>${avg.toFixed(1)}</b></span>
            <span>الحضور: <b>${student.attendance}%</b></span>
          </div>
        </div>
      </div>`;
  });

  studentsBox.innerHTML = html;
}

// ---------- زر الإضافة ----------
addBtn.onclick = function () {
  try {
    const newStudent = new Student(
      inputName.value,
      inputG1.value,
      inputG2.value,
      inputG3.value,
      inputAtt.value
    );

    studentsList.push(newStudent);
    errorBox.textContent = "";
    showStudents();

    inputName.value = "";
    inputG1.value = "";
    inputG2.value = "";
    inputG3.value = "";
    inputAtt.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

// ---------- لجنة الرأفة ----------
mercyBtn.onclick = function () {
  const struggling = studentsList.filter(function (st) {
    const a = st.average();
    return a >= 40 && a < 50;
  });

  const updated = struggling.map(function (st) {
    return { name: st.name, newAvg: st.average() + 5 };
  });

  const total = updated.reduce(function (acc, item) {
    return acc + item.newAvg;
  }, 0);

  if (updated.length === 0) {
    reportBox.innerHTML = `<p class="empty-text mb-0">مفيش طلاب متعثرين دلوقتي.</p>`;
    return;
  }

  const overall = total / updated.length;

  const chips = updated
    .map(item => `<span class="name-chip">${item.name} (${item.newAvg.toFixed(1)})</span>`)
    .join("");

  reportBox.innerHTML = `
    <div class="report-row">
      <div class="big-number">
        <small>عدد المتعثرين</small>
        <b>${updated.length}</b>
      </div>
      <div class="big-number">
        <small>المتوسط العام بعد الرأفة</small>
        <b>${overall.toFixed(2)}</b>
      </div>
    </div>
    <p class="mb-2">أسماء الطلاب:</p>
    <div>${chips}</div>`;
};
