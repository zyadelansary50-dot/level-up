const translations = {
    ar: {
        menu: "القائمة الرئيسية",
        home: "الرئيسية",
        tasks: "المهام",
        progress: "التقدم",
        welcome: "أهلاً بعودتك",
        heroTag: "رحلتك تبدأ الآن",
        heroTitle: "اصنع نسخة أفضل من نفسك.",
        heroDesc: "كل مهمة تنجزها تقربك من أهدافك.",
        start: "ابدأ رحلتك",
        totalTasks: "إجمالي المهام",
        completed: "المهام المكتملة",
        completion: "نسبة الإنجاز",
        allTime: "كل المهام",
        greatWork: "استمر في التقدم",
        yourProgress: "تقدمك الحالي",
        dailyFocus: "تركيز اليوم",
        todayTasks: "مهام اليوم",
        empty: "لا توجد مهام حتى الآن. ابدأ بإضافة مهمة!",
        completedLabel: "مكتمل",
        motivation: "النجاح يبدأ بخطوة صغيرة.",
        footer: "طوّر نفسك كل يوم.",
        placeholder: "اكتب مهمة جديدة...",
        alert: "اكتب اسم المهمة أولاً"
    },

    en: {
        menu: "MAIN MENU",
        home: "Home",
        tasks: "Tasks",
        progress: "Progress",
        welcome: "WELCOME BACK",
        heroTag: "YOUR JOURNEY STARTS NOW",
        heroTitle: "Become a better version of yourself.",
        heroDesc: "Every task you complete brings you closer to your goals.",
        start: "Start Your Journey",
        totalTasks: "Total Tasks",
        completed: "Completed Tasks",
        completion: "Completion Rate",
        allTime: "All tasks",
        greatWork: "Keep moving forward",
        yourProgress: "Your Progress",
        dailyFocus: "DAILY FOCUS",
        todayTasks: "Today's Tasks",
        empty: "No tasks yet. Add your first task!",
        completedLabel: "Completed",
        motivation: "Success starts with a small step.",
        footer: "Improve yourself every day.",
        placeholder: "Write a new task...",
        alert: "Please enter a task first"
    }
};

let language = localStorage.getItem("levelLanguage") || "ar";

let tasks = JSON.parse(
    localStorage.getItem("levelTasks") || "[]"
);

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

function saveTasks() {
    localStorage.setItem("levelTasks", JSON.stringify(tasks));
}

function updateLanguage() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    document.body.classList.toggle("english", language === "en");

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = translations[language][key];
    });

    taskInput.placeholder = translations[language].placeholder;

    renderTasks();
    updateStats();
}

function renderTasks() {
    taskList.innerHTML = "";

    emptyState.style.display = tasks.length ? "none" : "block";

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        if (task.done) {
            item.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {
            task.done = checkbox.checked;
            saveTasks();
            renderTasks();
            updateStats();
        });

        const name = document.createElement("span");
        name.className = "task-name";
        name.textContent = task.name;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "×";
        deleteButton.setAttribute("aria-label", "Delete task");

        deleteButton.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
            updateStats();
        });

        item.append(checkbox, name, deleteButton);
        taskList.appendChild(item);
    });
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.done).length;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("completionRate").textContent =
        percentage + "%";

    document.getElementById("circlePercent").textContent =
        percentage + "%";

    document.getElementById("progressCircle").style.background =
        `conic-gradient(#ff77b9 ${percentage}%, #292929 ${percentage}%)`;
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = taskInput.value.trim();

    if (!name) {
        alert(translations[language].alert);
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        done: false
    });

    saveTasks();

    taskInput.value = "";

    renderTasks();
    updateStats();
});

document.getElementById("languageBtn").addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";

    localStorage.setItem("levelLanguage", language);

    updateLanguage();
});

document.getElementById("focusBtn").addEventListener("click", () => {
    document.getElementById("taskInput").focus();

    document.getElementById("tasksSection").scrollIntoView({
        behavior: "smooth"
    });
});

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".nav-item").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const page = button.dataset.page;

        const target = page === "progress"
            ? "progressSection"
            : "tasksSection";

        document.getElementById(target).scrollIntoView({
            behavior: "smooth"
        });
    });
});

document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString(
        language === "ar" ? "ar-EG" : "en-US",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

updateLanguage(); 