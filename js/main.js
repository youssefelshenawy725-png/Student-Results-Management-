class Student {
    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {
        this.id = id;
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

    set grades(value) {
        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("يجب إدخال ثلاث درجات من 0 إلى 100");
        }

        const numericGrades = value.map(g =>
            g === "" || g === null ? NaN : Number(g)
        );

        if (numericGrades.some(g =>
            !Number.isFinite(g) || g < 0 || g > 100
        )) {
            throw new Error("يجب إدخال ثلاث درجات من 0 إلى 100");
        }

        this.#grades = numericGrades;
    }

    get grades() {
        return this.#grades;
    }

    set attendance(value) {
        const numericAttendance =
            value === "" || value === null ? NaN : Number(value);

        if (!Number.isFinite(numericAttendance) ||
            numericAttendance < 0 || numericAttendance > 100) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = numericAttendance;
    }

    get attendance() {
        return this.#attendance;
    }

    calculateAverage() {
        return this.#grades.reduce(
            (sum, grade) => sum + grade, 0
        ) / 3;
    }

    evaluateGrade() {
        const average = this.calculateAverage();

        if (average >= 90) return "A";
        if (average >= 80) return "B";
        if (average >= 70) return "C";
        if (average >= 60) return "D";
        return "E";
    }

    finalResult() {
        return this.calculateAverage() >= 50 &&
            this.#attendance >= 75
            ? "ناجح"
            : "راسب";
    }
}

// مصفوفة الطلاب
const studentsList = [];

// عناصر الصفحة
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorMessage = document.getElementById("errorMessage");
const studentsListElement = document.getElementById("studentsList");
const mercyReport = document.getElementById("mercyReport");

// إضافة طالب
addStudentBtn.addEventListener("click", function () {
    try {
        errorMessage.textContent = "";

        const name = studentName.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const student = new Student(
            studentsList.length + 1,
            name,
            [grade1.value, grade2.value, grade3.value],
            attendance.value
        );

        studentsList.push(student);

        studentsListElement.innerHTML += `
            <div class="alert alert-light border">
                <strong>${student.name}</strong>
                - المتوسط: ${student.calculateAverage().toFixed(2)}
                - التقدير: ${student.evaluateGrade()}
                - النتيجة: ${student.finalResult()}
            </div>
        `;

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorMessage.textContent = error.message;
    }
});

// لجنة الرأفة
mercyBtn.addEventListener("click", function () {
    const eligibleStudents = studentsList.filter(student => {
        const average = student.calculateAverage();
        return average >= 40 && average <= 49;
    });

    const adjustedStudents = eligibleStudents.map(student => ({
        name: student.name,
        newAverage: student.calculateAverage() + 5
    }));

    if (adjustedStudents.length === 0) {
        mercyReport.textContent =
            "لا يوجد طلاب مستحقون للجنة الرأفة.";
        return;
    }

    const total = adjustedStudents.reduce(
        (sum, student) => sum + student.newAverage, 0
    );

    const overallAverage = total / adjustedStudents.length;

    mercyReport.innerHTML = `
        <p>عدد الطلاب المستحقين: ${adjustedStudents.length}</p>

        <p>أسماء الطلاب:
        ${adjustedStudents.map(s => s.name).join("، ")}</p>

        <p>المتوسط بعد إضافة درجات الرأفة:
        ${overallAverage.toFixed(2)}</p>
    `;
});
