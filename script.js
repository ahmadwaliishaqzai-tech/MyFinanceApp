// =====================================
// MY FINANCE - MULTILINGUAL SYSTEM
// =====================================

const translations = {
  en: {
    appName: "My Finance",
    subtitle: "Personal Finance Manager",
    totalBalance: "Total Balance",
    income: "Income",
    expenses: "Expenses",
    quickActions: "Quick Actions",
    addIncome: "＋ Income",
    addExpense: "－ Expense",
    addTransaction: "Add Transaction",
    description: "Description",
    amount: "Amount (AFN)",
    selectCategory: "Select Category",
    food: "Food",
    transport: "Transport",
    education: "Education",
    shopping: "Shopping",
    salary: "Salary",
    other: "Other",
    saveTransaction: "Save Transaction",
    cancel: "Cancel",
    recentTransactions: "Recent Transactions",
    noTransactions: "No transactions yet.",
    home: "🏠 Home",
    finance: "💰 Finance",
    reports: "📊 Reports",
    settings: "⚙️ Settings",
    monthlyReport: "Monthly Report",
    selectMonth: "Select Month",
    monthlyIncome: "Monthly Income",
    monthlyExpense: "Monthly Expenses",
    monthlyBalance: "Monthly Balance",
    financeChart: "Income & Expenses Chart",
    delete: "Delete",
    confirmDelete: "Are you sure you want to delete this transaction?",
    validEntry: "Please enter a valid description, amount and category.",
    incomeLabel: "Income",
    expenseLabel: "Expenses",
    chartUnavailable: "Chart library could not load. Please check your internet connection."
  },

  ps: {
    appName: "زما مالي حساب",
    subtitle: "د شخصي مالي چارو مدیریت",
    totalBalance: "ټول بیلانس",
    income: "عاید",
    expenses: "لګښتونه",
    quickActions: "چټک فعالیتونه",
    addIncome: "＋ عاید",
    addExpense: "－ لګښت",
    addTransaction: "نوې معامله",
    description: "تشریح",
    amount: "اندازه (افغانۍ)",
    selectCategory: "کټګوري وټاکئ",
    food: "خواړه",
    transport: "ترانسپورټ",
    education: "زده کړې",
    shopping: "پېرودنه",
    salary: "معاش",
    other: "نور",
    saveTransaction: "معامله ثبت کړئ",
    cancel: "لغوه",
    recentTransactions: "وروستۍ معاملې",
    noTransactions: "تر اوسه کومه معامله نشته.",
    home: "🏠 کور",
    finance: "💰 مالي حساب",
    reports: "📊 راپورونه",
    settings: "⚙️ تنظیمات",
    monthlyReport: "میاشتنی راپور",
    selectMonth: "میاشت وټاکئ",
    monthlyIncome: "د میاشتې عاید",
    monthlyExpense: "د میاشتې لګښتونه",
    monthlyBalance: "د میاشتې پاتې بیلانس",
    financeChart: "د عاید او لګښت ګراف",
    delete: "حذف",
    confirmDelete: "ایا غواړئ دا معامله حذف کړئ؟",
    validEntry: "مهرباني وکړئ سمه تشریح، اندازه او کټګوري ولیکئ.",
    incomeLabel: "عاید",
    expenseLabel: "لګښتونه",
    chartUnavailable: "د ګراف سیستم نه دی پورته شوی. خپل انټرنېټ وګورئ."
  },

  fa: {
    appName: "مالیه من",
    subtitle: "مدیریت امور مالی شخصی",
    totalBalance: "موجودی کل",
    income: "درآمد",
    expenses: "مصارف",
    quickActions: "فعالیت‌های سریع",
    addIncome: "＋ درآمد",
    addExpense: "－ مصرف",
    addTransaction: "تراکنش جدید",
    description: "توضیحات",
    amount: "مقدار (افغانی)",
    selectCategory: "دسته‌بندی را انتخاب کنید",
    food: "غذا",
    transport: "ترانسپورت",
    education: "آموزش",
    shopping: "خرید",
    salary: "معاش",
    other: "سایر",
    saveTransaction: "ثبت تراکنش",
    cancel: "لغو",
    recentTransactions: "تراکنش‌های اخیر",
    noTransactions: "هنوز تراکنشی وجود ندارد.",
    home: "🏠 خانه",
    finance: "💰 امور مالی",
    reports: "📊 گزارش‌ها",
    settings: "⚙️ تنظیمات",
    monthlyReport: "گزارش ماهانه",
    selectMonth: "ماه را انتخاب کنید",
    monthlyIncome: "درآمد ماهانه",
    monthlyExpense: "مصارف ماهانه",
    monthlyBalance: "موجودی باقی‌مانده ماه",
    financeChart: "نمودار درآمد و مصارف",
    delete: "حذف",
    confirmDelete: "آیا می‌خواهید این تراکنش را حذف کنید؟",
    validEntry: "لطفاً توضیحات، مقدار و دسته‌بندی معتبر وارد کنید.",
    incomeLabel: "درآمد",
    expenseLabel: "مصارف",
    chartUnavailable: "سیستم نمودار بارگذاری نشد. اتصال اینترنت خود را بررسی کنید."
  }
};

// =====================================
// DATA STORAGE
// =====================================

let currentLanguage =
  localStorage.getItem("myFinanceLanguage") || "en";

if (!translations[currentLanguage]) {
  currentLanguage = "en";
}

let transactions = [];

try {
  transactions = JSON.parse(
    localStorage.getItem("myFinanceData") || "[]"
  );

  if (!Array.isArray(transactions)) {
    transactions = [];
  }
} catch (error) {
  transactions = [];
}

let financeChart = null;

function t(key) {
  return translations[currentLanguage]?.[key] ||
         translations.en[key] ||
         key;
}

function saveData() {
  localStorage.setItem(
    "myFinanceData",
    JSON.stringify(transactions)
  );
}

// =====================================
// TRANSLATE KNOWN DESCRIPTIONS
// =====================================

const descriptionTranslations = {
  "معاش": {
    en: "Salary",
    ps: "معاش",
    fa: "معاش"
  },

  "درآمد": {
    en: "Income",
    ps: "عاید",
    fa: "درآمد"
  },

  "عاید": {
    en: "Income",
    ps: "عاید",
    fa: "درآمد"
  },

  "لګښت": {
    en: "Expense",
    ps: "لګښت",
    fa: "مصرف"
  },

  "مصرف": {
    en: "Expense",
    ps: "لګښت",
    fa: "مصرف"
  },

  "کرایه": {
    en: "Rent",
    ps: "کرایه",
    fa: "کرایه"
  },

  "خوراک": {
    en: "Food",
    ps: "خواړه",
    fa: "غذا"
  },

  "ترانسپورټ": {
    en: "Transport",
    ps: "ترانسپورټ",
    fa: "ترانسپورت"
  },

  "تعلیم": {
    en: "Education",
    ps: "زده کړې",
    fa: "آموزش"
  },

  "پېرودنه": {
    en: "Shopping",
    ps: "پېرودنه",
    fa: "خرید"
  }
};

function translateDescription(value) {
  const original = String(value || "").trim();
  const key = original.toLowerCase();

  return descriptionTranslations[key]?.[currentLanguage] ||
         original;
}

// =====================================
// TRANSLATE CATEGORY
// =====================================

function translateCategory(category) {
  const categoryMap = {
    food: "food",
    transport: "transport",
    education: "education",
    shopping: "shopping",
    salary: "salary",
    other: "other"
  };

  const key = String(category || "other").toLowerCase();

  return t(categoryMap[key] || "other");
}

// =====================================
// LANGUAGE SYSTEM
// =====================================

function changeLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;

  localStorage.setItem("myFinanceLanguage", language);

  document.documentElement.lang = language;

  document.documentElement.dir =
    language === "en" ? "ltr" : "rtl";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (translations[language][key]) {
      element.textContent = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = t(key);
  });

  const languageSelect =
    document.getElementById("languageSelect");

  if (languageSelect) {
    languageSelect.value = language;
  }

  updateDashboard();
  updateMonthlyReport();
}

// =====================================
// TRANSACTION FORM
// =====================================

function openForm(type) {
  const section = document.getElementById("formSection");
  const title = document.getElementById("formTitle");

  if (!section || !title) return;

  section.hidden = false;
  section.dataset.type = type;

  title.textContent =
    type === "income" ? t("addIncome") : t("addExpense");

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function closeForm() {
  const section = document.getElementById("formSection");
  const form = document.getElementById("transactionForm");

  if (section) section.hidden = true;
  if (form) form.reset();
}

// =====================================
// SAVE TRANSACTION
// =====================================

const transactionForm =
  document.getElementById("transactionForm");

if (transactionForm) {
  transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const section = document.getElementById("formSection");

    const type = section.dataset.type;

    const description =
      document.getElementById("description").value.trim();

    const amount =
      Number(document.getElementById("amount").value);

    const category =
      document.getElementById("category").value;

    if (
      !description ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !category
    ) {
      alert(t("validEntry"));
      return;
    }

    transactions.unshift({
      id: Date.now(),
      type: type,
      description: description,
      amount: amount,
      category: category,
      date: new Date().toISOString()
    });

    saveData();
    closeForm();
    updateDashboard();
    updateMonthlyReport();
  });
}

// =====================================
// DELETE TRANSACTION
// =====================================

function deleteTransaction(id) {
  if (!confirm(t("confirmDelete"))) return;

  transactions = transactions.filter(
    item => String(item.id) !== String(id)
  );

  saveData();
  updateDashboard();
  updateMonthlyReport();
}

// =====================================
// SAFE TEXT
// =====================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// =====================================
// MONEY FORMAT
// =====================================

function formatMoney(value) {
  const number = Number(value || 0);

  const formatted = number.toLocaleString(
    currentLanguage === "en" ? "en-US" :
    currentLanguage === "ps" ? "ps-AF" : "fa-AF"
  );

  return formatted + " AFN";
}

// =====================================
// MAIN DASHBOARD
// =====================================

function updateDashboard() {
  const totalIncome = transactions
    .filter(item => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalExpense = transactions
    .filter(item => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const balance = totalIncome - totalExpense;

  const balanceElement = document.getElementById("balance");
  const incomeElement = document.getElementById("income");
  const expenseElement = document.getElementById("expense");

  if (balanceElement) balanceElement.textContent = formatMoney(balance);
  if (incomeElement) incomeElement.textContent = formatMoney(totalIncome);
  if (expenseElement) expenseElement.textContent = formatMoney(totalExpense);

  const list = document.getElementById("transactionList");

  if (!list) return;

  if (transactions.length === 0) {
    list.innerHTML =
      `<p class="empty">${t("noTransactions")}</p>`;
    return;
  }

  list.innerHTML = transactions.map(item => {
    const categoryName = translateCategory(item.category);

    const description =
      translateDescription(item.description);

    const sign = item.type === "income" ? "+" : "-";

    const date = item.date
      ? new Date(item.date).toLocaleDateString(
          currentLanguage === "en" ? "en-US" :
          currentLanguage === "ps" ? "ps-AF" : "fa-AF"
        )
      : "";

    return `
      <div class="transaction-item">
        <div>
          <strong>${escapeHTML(description)}</strong>
          <p>${escapeHTML(categoryName)} · ${escapeHTML(date)}</p>
        </div>

        <div>
          <strong>${sign}${formatMoney(item.amount)}</strong>

          <button type="button"
            onclick="deleteTransaction('${Number(item.id)}')">
            ${t("delete")}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// =====================================
// MONTHLY REPORT
// =====================================

function getSelectedMonth() {
  const monthInput = document.getElementById("reportMonth");

  if (monthInput && monthInput.value) {
    return monthInput.value;
  }

  return new Date().toISOString().slice(0, 7);
}

function getMonthlyTransactions() {
  const selectedMonth = getSelectedMonth();

  return transactions.filter(item => {
    if (!item.date) return false;

    const date = new Date(item.date);

    if (isNaN(date.getTime())) return false;

    const transactionMonth =
      date.getFullYear() + "-" +
      String(date.getMonth() + 1).padStart(2, "0");

    return transactionMonth === selectedMonth;
  });
}

function updateMonthlyReport() {
  const monthlyTransactions = getMonthlyTransactions();

  const monthlyIncome = monthlyTransactions
    .filter(item => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const monthlyExpense = monthlyTransactions
    .filter(item => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const monthlyBalance = monthlyIncome - monthlyExpense;

  const incomeElement = document.getElementById("monthlyIncome");
  const expenseElement = document.getElementById("monthlyExpense");
  const balanceElement = document.getElementById("monthlyBalance");

  if (incomeElement) incomeElement.textContent = formatMoney(monthlyIncome);
  if (expenseElement) expenseElement.textContent = formatMoney(monthlyExpense);
  if (balanceElement) balanceElement.textContent = formatMoney(monthlyBalance);

  updateFinanceChart(monthlyIncome, monthlyExpense);
}

// =====================================
// FINANCE CHART
// =====================================

function updateFinanceChart(income, expense) {
  const canvas = document.getElementById("financeChart");

  if (!canvas) return;

  if (typeof Chart === "undefined") {
    const container = canvas.parentElement;

    if (container) {
      container.innerHTML =
        `<p>${t("chartUnavailable")}</p>`;
    }

    return;
  }

  const chartData = {
    labels: [
      t("incomeLabel"),
      t("expenseLabel")
    ],

    datasets: [{
      label: t("financeChart"),
      data: [income, expense],
      backgroundColor: ["#22c55e", "#ef4444"],
      borderRadius: 8,
      borderWidth: 0
    }]
  };

  if (financeChart) {
    financeChart.data = chartData;

    financeChart.options.locale =
      currentLanguage === "en" ? "en-US" :
      currentLanguage === "ps" ? "ps-AF" : "fa-AF";

    financeChart.update();
    return;
  }

  financeChart = new Chart(canvas, {
    type: "bar",

    data: chartData,

    options: {
      responsive: true,
      maintainAspectRatio: false,

      locale:
        currentLanguage === "en" ? "en-US" :
        currentLanguage === "ps" ? "ps-AF" : "fa-AF",

      plugins: {
        legend: {
          display: false
        }
      },

      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// =====================================
// START APPLICATION
// =====================================

function startApplication() {
  const monthInput = document.getElementById("reportMonth");

  if (monthInput) {
    monthInput.value = getSelectedMonth();

    monthInput.addEventListener("change", function() {
      updateMonthlyReport();
    });
  }

  changeLanguage(currentLanguage);
  updateDashboard();
  updateMonthlyReport();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApplication);
} else {
  startApplication();
} 