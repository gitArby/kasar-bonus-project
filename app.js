// ================================================
//  Kasař — app.js
// ================================================

// ===================================================
//  PŘEKLADY / TRANSLATIONS
// ===================================================
const TRANSLATIONS = {
    cs: {
        appTagline:         'Správa peněz bez blbostí.',
        login:              'Přihlásit se',
        register:           'Registrovat se',
        username:           'Uživatelské jméno',
        usernamePh:         'Zadej přezdívku',
        password:           'Heslo',
        passwordPh:         'Minimálně 4 znaky',
        fullName:           'Celé jméno',
        fullNamePh:         'Jak ti říkají?',
        confirmPassword:    'Zopakuj heslo',
        confirmPasswordPh:  'Ještě jednou',
        loginBtn:           'Vstoupit',
        registerBtn:        'Vytvořit účet',
        demoHint:           'Demo: demo / 1234',

        navDashboard:       'Přehled',
        navTransactions:    'Transakce',
        navGoals:           'Cíle',
        navBudgets:         'Limity',
        navSettings:        'Nastavení',

        balanceLabel:       'Celkový zůstatek',
        incomeLbl:          'Příjmy',
        expenseLbl:         'Výdaje',
        finScore:           'Finanční skóre',

        incomeVsExpenses:   'Příjmy vs. Výdaje',
        spendingByCategory: 'Výdaje dle kategorie',
        recentTransactions: 'Nedávné transakce',
        viewAll:            'Zobrazit vše →',
        last3months:        'Poslední 3 měsíce',
        last6months:        'Posledních 6 měsíců',
        last12months:       'Posledních 12 měsíců',
        lastMonth:          'minulý měsíc',

        transactionsSubtitle:'Všechny příjmy a výdaje',
        allTypes:            'Všechny typy',
        incomeOnly:          'Pouze příjmy',
        expensesOnly:        'Pouze výdaje',
        allCategories:       'Všechny kategorie',
        allMonths:           'Všechny měsíce',
        searchPlaceholder:   'Hledat... (nebo stiskni /)',
        exportCsv:           'Export CSV',
        sortDateDesc:        'Datum ↓',
        sortDateAsc:         'Datum ↑',
        sortAmountDesc:      'Částka ↓',
        sortAmountAsc:       'Částka ↑',

        typeLbl:             'Typ transakce',
        descriptionLbl:      'Popis',
        descriptionPh:       'Na co šly peníze?',
        amountLbl:           'Částka',
        categoryLbl:         'Kategorie',
        dateLbl:             'Datum',
        noteLbl:             'Poznámka',
        noteOptional:        '(nepovinné)',
        notePh:              'Cokoliv dalšího...',
        addTransactionTitle: 'Přidat transakci',
        editTransactionTitle:'Upravit transakci',
        saveTransaction:     'Uložit',

        goalsSubtitle:       'Spoř na konkrétní věci, které chceš',
        addGoal:             'Nový cíl',
        setGoal:             'Nový cíl',
        editGoalTitle:       'Upravit cíl',
        saveGoal:            'Uložit cíl',
        goalNameLbl:         'Název cíle',
        goalNamePh:          'iPhone, Dovolená, Auto...',
        goalEmojiLbl:        'Emoji',
        goalColorLbl:        'Barva',
        goalTargetLbl:       'Cílová částka',
        goalCurrentLbl:      'Aktuálně naspořeno',
        addMoney:            'Přidat',
        addMoneyLbl:         'Přidej úsporu',
        goalComplete:        '🎉 Dosaženo!',
        goalRemaining:       'zbývá',
        addToGoalBtn:        'Naspořit',
        noGoals:             'Zatím žádné cíle.',
        noGoalsHint:         'Přidej si cíl a sleduj, jak se plní!',

        budgetsSubtitle:    'Nastav si limity a drž se jich',
        addBudget:          'Nový limit',
        setBudget:          'Nový limit',
        editBudgetTitle:    'Upravit limit',
        monthlyLimit:       'Měsíční limit',
        monthLbl:           'Měsíc',
        saveBudget:         'Uložit',
        spent:              'Utraceno',
        budgetOf:           'z',
        onTrack:            'V pohodě',
        watchOut:           'Pozor!',
        overBudgetBy:       'Překročeno o',
        editBtn:            'Upravit',

        settingsSubtitle:   'Tvoje předvolby a data',
        profile:            'Profil',
        displayName:        'Zobrazované jméno',
        displayNamePh:      'Jak se jmenuješ?',
        currency:           'Měna',
        saveSettings:       'Uložit',
        categoriesTitle:    'Kategorie',
        dataManagement:     'Správa dat',
        dataManagementDesc: 'Exportuj zálohu nebo smaž celý účet. Zálohu uschovej na bezpečném místě.',
        exportBackup:       'Exportovat zálohu (JSON)',
        clearAllData:       'Smazat vše',
        categoryNamePh:     'Název kategorie',
        add:                'Přidat',
        expenseType:        'Výdaj',
        incomeType:         'Příjem',

        cancel:             'Zrušit',
        areYouSure:         'Fakt to chceš smazat?',
        yesDelete:          'Ano, smazat',
        confirmDeleteTrans: 'Smazat tuto transakci? Nejde to vrátit.',
        confirmDeleteBudget:'Smazat tento limit?',
        confirmDeleteCat:   'Smazat kategorii? Transakce zůstanou zachovány.',
        confirmDeleteGoal:  'Smazat tento cíl?',
        confirmClearAll:    'Tím se NENÁVRATNĚ smažou všechny tvoje data. Opravdu?',

        toastTransAdded:    'Transakce přidána 💸',
        toastTransUpdated:  'Transakce upravena ✏️',
        toastTransDeleted:  'Transakce smazána.',
        toastBudgetSaved:   'Limit uložen 🎯',
        toastBudgetDeleted: 'Limit smazán.',
        toastGoalSaved:     'Cíl uložen 🚀',
        toastGoalDeleted:   'Cíl smazán.',
        toastGoalProgress:  'Skvěle! Přidáno k cíli 💰',
        toastCatAdded:      'Kategorie přidána!',
        toastCatDeleted:    'Kategorie smazána.',
        toastSettingsSaved: 'Nastavení uloženo ✅',
        toastCsvExported:   'CSV exportováno!',
        toastBackupExported:'Záloha uložena!',
        toastDataCleared:   'Všechno smazáno.',
        toastCatNameReq:    'Zadej název kategorie.',

        errUserNotFound:    'Uživatel nenalezen.',
        errWrongPassword:   'Špatné heslo.',
        errUsernameTaken:   'Přezdívka je už obsazená.',
        errUsernameShort:   'Přezdívka musí mít aspoň 3 znaky.',
        errPasswordShort:   'Heslo musí mít aspoň 4 znaky.',
        errPasswordMismatch:'Hesla se neshodují.',
        successAccountCreated:'Účet vytvořen! Můžeš se přihlásit.',

        emptyTransactions:  'Nic tady není. Zkus jiné filtry.',
        emptyRecent:        'Žádné transakce — přidej první!',
        emptyBudgets:       'Žádné limity. Nastav si je a přestaň přehazovat!',
        emptyExpenses:      'Žádné výdaje tento měsíc. Šetřivec!',
        noExpensesYet:      'Zatím bez výdajů',

        showing:            'Zobrazuji',
        net:                'Bilance',
        totalSpent:         'celkem utraceno',

        catSalary:          'Plat',
        catFreelance:       'Freelance',
        catInvestment:      'Investice',
        catOtherIncome:     'Ostatní příjmy',
        catFood:            'Jídlo a pití',
        catTransport:       'Doprava',
        catHousing:         'Bydlení',
        catShopping:        'Nákupy',
        catEntertainment:   'Zábava',
        catHealthcare:      'Zdraví',
        catEducation:       'Vzdělání',
        catBills:           'Účty a energie',
        catTravel:          'Cestování',
        catOtherExpense:    'Ostatní',

        months: ['Leden','Únor','Březen','Duben','Květen','Červen',
                 'Červenec','Srpen','Září','Říjen','Listopad','Prosinec'],

        // Finanční skóre popisky
        scoreLow:    'Zkontroluj výdaje 😬',
        scoreMedLow: 'Dáváš ze sebe vše... do obchodů 🛒',
        scoreMed:    'Průměrný hospodář 🤷',
        scoreGood:   'Šetřivý mistr 💪',
        scoreGreat:  'Warren Buffett by záviděl 🚀',

        // Osobnosti
        personalitySaver:    '🏦 Šetřivec',
        personalityBalanced: '⚖️ Rovnováha',
        personalitySpender:  '🛒 Utrácivec',
        personalityInvestor: '📈 Investor',
    },

    en: {
        appTagline:         'Finance tracking without the nonsense.',
        login:              'Login',
        register:           'Register',
        username:           'Username',
        usernamePh:         'Your username',
        password:           'Password',
        passwordPh:         'At least 4 chars',
        fullName:           'Full Name',
        fullNamePh:         'What do they call you?',
        confirmPassword:    'Confirm Password',
        confirmPasswordPh:  'Once more',
        loginBtn:           'Enter',
        registerBtn:        'Create Account',
        demoHint:           'Demo: demo / 1234',

        navDashboard:       'Home',
        navTransactions:    'Transactions',
        navGoals:           'Goals',
        navBudgets:         'Budgets',
        navSettings:        'Settings',

        balanceLabel:       'Total Balance',
        incomeLbl:          'Income',
        expenseLbl:         'Expenses',
        finScore:           'Financial Score',

        incomeVsExpenses:   'Income vs Expenses',
        spendingByCategory: 'Spending by Category',
        recentTransactions: 'Recent Transactions',
        viewAll:            'View all →',
        last3months:        'Last 3 Months',
        last6months:        'Last 6 Months',
        last12months:       'Last 12 Months',
        lastMonth:          'last month',

        transactionsSubtitle:'All income and expenses',
        allTypes:            'All Types',
        incomeOnly:          'Income Only',
        expensesOnly:        'Expenses Only',
        allCategories:       'All Categories',
        allMonths:           'All Months',
        searchPlaceholder:   'Search... (or press /)',
        exportCsv:           'Export CSV',
        sortDateDesc:        'Date ↓',
        sortDateAsc:         'Date ↑',
        sortAmountDesc:      'Amount ↓',
        sortAmountAsc:       'Amount ↑',

        typeLbl:             'Transaction Type',
        descriptionLbl:      'Description',
        descriptionPh:       'What was it for?',
        amountLbl:           'Amount',
        categoryLbl:         'Category',
        dateLbl:             'Date',
        noteLbl:             'Note',
        noteOptional:        '(optional)',
        notePh:              'Any extra details...',
        addTransactionTitle: 'Add Transaction',
        editTransactionTitle:'Edit Transaction',
        saveTransaction:     'Save',

        goalsSubtitle:       'Save up for the things you actually want',
        addGoal:             'New Goal',
        setGoal:             'New Goal',
        editGoalTitle:       'Edit Goal',
        saveGoal:            'Save Goal',
        goalNameLbl:         'Goal Name',
        goalNamePh:          'iPhone, Holiday, Car...',
        goalEmojiLbl:        'Emoji',
        goalColorLbl:        'Color',
        goalTargetLbl:       'Target Amount',
        goalCurrentLbl:      'Already Saved',
        addMoney:            'Add',
        addMoneyLbl:         'Add to savings',
        goalComplete:        '🎉 Achieved!',
        goalRemaining:       'remaining',
        addToGoalBtn:        'Save up',
        noGoals:             'No goals yet.',
        noGoalsHint:         'Add a goal and watch it fill up!',

        budgetsSubtitle:    'Set limits and stick to them',
        addBudget:          'New Budget',
        setBudget:          'New Budget',
        editBudgetTitle:    'Edit Budget',
        monthlyLimit:       'Monthly Limit',
        monthLbl:           'Month',
        saveBudget:         'Save',
        spent:              'Spent',
        budgetOf:           'of',
        onTrack:            'On track',
        watchOut:           'Watch out!',
        overBudgetBy:       'Over budget by',
        editBtn:            'Edit',

        settingsSubtitle:   'Your preferences and data',
        profile:            'Profile',
        displayName:        'Display Name',
        displayNamePh:      'Your name',
        currency:           'Currency',
        saveSettings:       'Save',
        categoriesTitle:    'Categories',
        dataManagement:     'Data Management',
        dataManagementDesc: 'Export a backup or wipe your account. Keep the backup somewhere safe.',
        exportBackup:       'Export Backup (JSON)',
        clearAllData:       'Delete Everything',
        categoryNamePh:     'Category name',
        add:                'Add',
        expenseType:        'Expense',
        incomeType:         'Income',

        cancel:             'Cancel',
        areYouSure:         'Are you sure?',
        yesDelete:          'Yes, Delete',
        confirmDeleteTrans: 'Delete this transaction? Cannot be undone.',
        confirmDeleteBudget:'Delete this budget?',
        confirmDeleteCat:   'Delete category? Transactions will be kept.',
        confirmDeleteGoal:  'Delete this goal?',
        confirmClearAll:    'This will PERMANENTLY delete all your data. Sure?',

        toastTransAdded:    'Transaction added 💸',
        toastTransUpdated:  'Transaction updated ✏️',
        toastTransDeleted:  'Transaction deleted.',
        toastBudgetSaved:   'Budget saved 🎯',
        toastBudgetDeleted: 'Budget deleted.',
        toastGoalSaved:     'Goal saved 🚀',
        toastGoalDeleted:   'Goal deleted.',
        toastGoalProgress:  'Nice! Added to goal 💰',
        toastCatAdded:      'Category added!',
        toastCatDeleted:    'Category deleted.',
        toastSettingsSaved: 'Settings saved ✅',
        toastCsvExported:   'CSV exported!',
        toastBackupExported:'Backup saved!',
        toastDataCleared:   'All data cleared.',
        toastCatNameReq:    'Please enter a category name.',

        errUserNotFound:    'User not found.',
        errWrongPassword:   'Wrong password.',
        errUsernameTaken:   'Username already taken.',
        errUsernameShort:   'Username needs at least 3 characters.',
        errPasswordShort:   'Password needs at least 4 characters.',
        errPasswordMismatch:'Passwords do not match.',
        successAccountCreated:'Account created! You can now log in.',

        emptyTransactions:  'Nothing here. Try different filters.',
        emptyRecent:        'No transactions yet — add your first!',
        emptyBudgets:       'No budgets set. Add one and stay on track!',
        emptyExpenses:      'No expenses this month. Nice saver!',
        noExpensesYet:      'No expenses yet',

        showing:            'Showing',
        net:                'Net',
        totalSpent:         'total spent',

        catSalary:          'Salary',
        catFreelance:       'Freelance',
        catInvestment:      'Investment',
        catOtherIncome:     'Other Income',
        catFood:            'Food & Drinks',
        catTransport:       'Transport',
        catHousing:         'Housing',
        catShopping:        'Shopping',
        catEntertainment:   'Entertainment',
        catHealthcare:      'Health',
        catEducation:       'Education',
        catBills:           'Bills & Utilities',
        catTravel:          'Travel',
        catOtherExpense:    'Other',

        months: ['January','February','March','April','May','June',
                 'July','August','September','October','November','December'],

        scoreLow:    'Check your spending 😬',
        scoreMedLow: 'Spending machine activated 🛒',
        scoreMed:    'Average spender 🤷',
        scoreGood:   'Smart saver 💪',
        scoreGreat:  'Warren Buffett approves 🚀',

        personalitySaver:    '🏦 The Saver',
        personalityBalanced: '⚖️ Balanced',
        personalitySpender:  '🛒 The Spender',
        personalityInvestor: '📈 The Investor',
    }
};

// ===================================================
//  VÝCHOZÍ KATEGORIE
// ===================================================
const DEFAULT_CATEGORIES = [
    { id: 'c1',  nameKey: 'catSalary',       type: 'income',  color: '#10b981', icon: 'fas fa-briefcase'      },
    { id: 'c2',  nameKey: 'catFreelance',    type: 'income',  color: '#34d399', icon: 'fas fa-laptop-code'    },
    { id: 'c3',  nameKey: 'catInvestment',   type: 'income',  color: '#6ee7b7', icon: 'fas fa-chart-line'     },
    { id: 'c4',  nameKey: 'catOtherIncome',  type: 'income',  color: '#a7f3d0', icon: 'fas fa-plus-circle'    },
    { id: 'c5',  nameKey: 'catFood',         type: 'expense', color: '#f43f5e', icon: 'fas fa-utensils'       },
    { id: 'c6',  nameKey: 'catTransport',    type: 'expense', color: '#fb923c', icon: 'fas fa-car'            },
    { id: 'c7',  nameKey: 'catHousing',      type: 'expense', color: '#a78bfa', icon: 'fas fa-home'           },
    { id: 'c8',  nameKey: 'catShopping',     type: 'expense', color: '#f472b6', icon: 'fas fa-bag-shopping'   },
    { id: 'c9',  nameKey: 'catEntertainment',type: 'expense', color: '#60a5fa', icon: 'fas fa-gamepad'        },
    { id: 'c10', nameKey: 'catHealthcare',   type: 'expense', color: '#f87171', icon: 'fas fa-heart-pulse'    },
    { id: 'c11', nameKey: 'catEducation',    type: 'expense', color: '#38bdf8', icon: 'fas fa-graduation-cap' },
    { id: 'c12', nameKey: 'catBills',        type: 'expense', color: '#94a3b8', icon: 'fas fa-bolt'           },
    { id: 'c13', nameKey: 'catTravel',       type: 'expense', color: '#fbbf24', icon: 'fas fa-plane'          },
    { id: 'c14', nameKey: 'catOtherExpense', type: 'expense', color: '#64748b', icon: 'fas fa-circle-minus'   },
];

// ===================================================
//  STAV A OBSERVER
// ===================================================
let currentUser = null;
let currentLang = 'cs';
let addToGoalTargetId = null;
let scrollObserver = null;
let currentPinInput = '';
let settingPinMode = false;
let verifyPinMode = false;
let newPinTemp = '';

function initObserver() {
    if (scrollObserver) scrollObserver.disconnect();
    scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    
    setTimeout(() => {
        document.querySelectorAll('.card, .hero-card, .transaction-item, .goal-card, .budget-card, .insight-card').forEach((el, index) => {
            if (!el.classList.contains('reveal')) {
                el.classList.add('reveal');
                // Jemné kaskádové zpoždění
                if (index < 10) el.style.transitionDelay = `${index * 0.04}s`;
            }
            scrollObserver.observe(el);
        });
    }, 50);
}

// ===================================================
//  PŘEKLADY
// ===================================================
function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key])
        || (TRANSLATIONS['cs'][key])
        || key;
}

function getCatName(cat) {
    return cat.nameKey ? t(cat.nameKey) : (cat.name || '?');
}

function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = TRANSLATIONS[currentLang][el.getAttribute('data-i18n')];
        if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const v = TRANSLATIONS[currentLang][el.getAttribute('data-i18n-ph')];
        if (v !== undefined) el.placeholder = v;
    });
    document.getElementById('langCsBtn').classList.toggle('active', currentLang === 'cs');
    document.getElementById('langEnBtn').classList.toggle('active', currentLang === 'en');
}

function setLang(lang) {
    currentLang = lang;
    save('ksr_lang', lang);
    applyLanguage();
    const active = document.querySelector('.page.active');
    if (active) {
        const id = active.id;
        if (id === 'dashboardPage')    loadDashboard();
        if (id === 'transactionsPage') loadTransactions();
        if (id === 'goalsPage')        loadGoals();
        if (id === 'budgetPage')       loadBudgets();
        if (id === 'settingsPage')     initSettingsPage();
    }
}

// ===================================================
//  ÚLOŽIŠTĚ
// ===================================================
function save(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

function load(key, fallback = null) {
    try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
    catch { return fallback; }
}

function getUserData(field, fallback = null) {
    const d = load(`ksr_${currentUser.username}`, {});
    return d[field] !== undefined ? d[field] : fallback;
}

function setUserData(field, value) {
    const d = load(`ksr_${currentUser.username}`, {});
    d[field] = value;
    save(`ksr_${currentUser.username}`, d);
}

const getTransactions = () => getUserData('transactions', []);
const getBudgets      = () => getUserData('budgets', []);
const getGoals        = () => getUserData('goals', []);
const getCategories   = () => getUserData('categories', DEFAULT_CATEGORIES);
const getSubscriptions= () => getUserData('subscriptions', []);
const getSettings     = () => getUserData('settings', { currency: 'Kč', name: '' });
const getCurrency     = () => getSettings().currency || 'Kč';

// ===================================================
//  FORMÁTOVÁNÍ
// ===================================================
function formatMoney(amount) {
    const cur = getCurrency();
    const abs = Math.abs(amount);
    if (cur === 'Kč') {
        const [intPart, dec] = abs.toFixed(2).split('.');
        return `${intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')},${dec}\u00a0Kč`;
    }
    const [intPart, dec] = abs.toFixed(2).split('.');
    return `${cur}${intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${dec}`;
}

function formatDateShort(dateStr) {
    const d = new Date(dateStr + 'T12:00:00');
    if (currentLang === 'cs') return `${d.getDate()}.\u00a0${d.getMonth() + 1}.`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function monthKey(dateStr) {
    const d = new Date(dateStr);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function monthLabel(mk) {
    const [yr, mo] = mk.split('-');
    if (currentLang === 'cs') return `${t('months')[parseInt(mo) - 1]} ${yr}`;
    return new Date(yr, mo - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function escapeHtml(str) {
    const el = document.createElement('div');
    el.textContent = str;
    return el.innerHTML;
}

function getGreeting(name) {
    const h = new Date().getHours();
    if (currentLang === 'cs') {
        if (h < 5)  return `Ještě vzhůru, ${name}? 🌙`;
        if (h < 10) return `Dobré ráno, ${name}! ☀️`;
        if (h < 12) return `Dobrý den, ${name}!`;
        if (h < 14) return `Dobré poledne, ${name}! 🍽️`;
        if (h < 18) return `Odpoledne se daří, ${name}?`;
        if (h < 22) return `Dobrý večer, ${name}! 🌆`;
        return `Pozdní noc, ${name}. Zítra budeš šetřit líp 😴`;
    }
    if (h < 5)  return `Still up, ${name}? 🌙`;
    if (h < 12) return `Good morning, ${name}! ☀️`;
    if (h < 18) return `Good afternoon, ${name}!`;
    if (h < 22) return `Good evening, ${name}! 🌆`;
    return `Late night, ${name}. Sleep well 😴`;
}

// ===================================================
//  DEMO DATA
// ===================================================
function generateDemoData() {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const rng = (a, b) => +(Math.random() * (b - a) + a).toFixed(0);
    const day = (off) => new Date(y, m, now.getDate() + off).toISOString().split('T')[0];

    const transactions = [
        { id:'td1',  type:'income',  description:'Měsíční plat',      amount:38000, category:'c1',  date:day(-28), note:'', createdAt:new Date().toISOString() },
        { id:'td2',  type:'income',  description:'Freelance web',      amount:7500,  category:'c2',  date:day(-14), note:'Projekt pro kavárnu', createdAt:new Date().toISOString() },
        { id:'td3',  type:'income',  description:'Dividendy ETF',      amount:1100,  category:'c3',  date:day(-9),  note:'', createdAt:new Date().toISOString() },
        { id:'td4',  type:'expense', description:'Nájem',              amount:11500, category:'c7',  date:day(-27), note:'', createdAt:new Date().toISOString() },
        { id:'td5',  type:'expense', description:'Albert — potraviny', amount:rng(900,1400), category:'c5', date:day(-22), note:'', createdAt:new Date().toISOString() },
        { id:'td6',  type:'expense', description:'Netflix',            amount:329,   category:'c9',  date:day(-20), note:'', createdAt:new Date().toISOString() },
        { id:'td7',  type:'expense', description:'Opencard MHD',       amount:550,   category:'c6',  date:day(-18), note:'', createdAt:new Date().toISOString() },
        { id:'td8',  type:'expense', description:'Udemy — JS kurz',    amount:390,   category:'c11', date:day(-15), note:'', createdAt:new Date().toISOString() },
        { id:'td9',  type:'expense', description:'Večeře Nusle',       amount:rng(500,900), category:'c5', date:day(-11), note:'S kamarády', createdAt:new Date().toISOString() },
        { id:'td10', type:'expense', description:'E.ON elektřina',     amount:980,   category:'c12', date:day(-8),  note:'', createdAt:new Date().toISOString() },
        { id:'td11', type:'expense', description:'Nike tenisky',       amount:2490,  category:'c8',  date:day(-5),  note:'Air Max', createdAt:new Date().toISOString() },
        { id:'td12', type:'expense', description:'Kavárna + snídaně',  amount:rng(200,400), category:'c5', date:day(-3), note:'', createdAt:new Date().toISOString() },
        { id:'td13', type:'expense', description:'Lékař',              amount:350,   category:'c10', date:day(-1),  note:'', createdAt:new Date().toISOString() },
    ];

    const budgets = [
        { id:'bd1', category:'c5',  amount:4500, month:`${y}-${String(m+1).padStart(2,'0')}` },
        { id:'bd2', category:'c9',  amount:700,  month:`${y}-${String(m+1).padStart(2,'0')}` },
        { id:'bd3', category:'c12', amount:1200, month:`${y}-${String(m+1).padStart(2,'0')}` },
    ];

    const goals = [
        { id:'gd1', name:'Nový MacBook', emoji:'💻', color:'#38bdf8', targetAmount:45000, savedAmount:12000, createdAt:new Date().toISOString() },
        { id:'gd2', name:'Dovolená Řecko', emoji:'🏖️', color:'#f59e0b', targetAmount:25000, savedAmount:8500, createdAt:new Date().toISOString() },
        { id:'gd3', name:'Nouzový fond', emoji:'🛡️', color:'#10b981', targetAmount:100000, savedAmount:34000, createdAt:new Date().toISOString() },
    ];

    return { transactions, budgets, goals };
}

// ===================================================
//  AUTH
// ===================================================
function initAuth() {
    const users = load('ksr_users', {});
    if (!users['demo']) {
        users['demo'] = { name: 'Demo Uživatel', password: btoa('1234') };
        save('ksr_users', users);
        const seed = generateDemoData();
        save('ksr_demo', {
            transactions: seed.transactions,
            budgets:      seed.budgets,
            goals:        seed.goals,
            categories:   DEFAULT_CATEGORIES,
            settings:     { currency: 'Kč', name: 'Demo Uživatel' }
        });
    }

    currentLang = load('ksr_lang', 'cs');
    applyLanguage();

    const saved = load('ksr_currentUser');
    if (saved) { currentUser = saved; showApp(); }
}

function switchAuthTab(tab, event) {
    document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
    document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
    document.getElementById('loginError').textContent = '';
    document.getElementById('registerError').textContent = '';
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const errEl    = document.getElementById('loginError');
    const users    = load('ksr_users', {});

    if (!users[username])                            { errEl.textContent = t('errUserNotFound');    return; }
    if (users[username].password !== btoa(password)) { errEl.textContent = t('errWrongPassword');   return; }

    errEl.textContent = '';
    currentUser = { username, name: users[username].name };
    save('ksr_currentUser', currentUser);
    showApp();
}

function handleRegister(e) {
    e.preventDefault();
    const name     = document.getElementById('regName').value.trim();
    const username = document.getElementById('regUsername').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
    const confirm  = document.getElementById('regConfirm').value;
    const errEl    = document.getElementById('registerError');

    if (username.length < 3) { errEl.textContent = t('errUsernameShort');   return; }
    if (password.length < 4) { errEl.textContent = t('errPasswordShort');   return; }
    if (password !== confirm) { errEl.textContent = t('errPasswordMismatch'); return; }

    const users = load('ksr_users', {});
    if (users[username]) { errEl.textContent = t('errUsernameTaken'); return; }

    users[username] = { name, password: btoa(password) };
    save('ksr_users', users);

    errEl.style.color = 'var(--success)';
    errEl.textContent = t('successAccountCreated');
    setTimeout(() => {
        errEl.style.color = '';
        errEl.textContent  = '';
        document.querySelectorAll('.auth-tab')[0].click();
        document.getElementById('loginUsername').value = username;
    }, 1800);
}

function logout() {
    localStorage.removeItem('ksr_currentUser');
    currentUser = null;
    verifyPinMode = false;
    settingPinMode = false;
    currentPinInput = '';
    document.getElementById('mainApp').classList.add('hidden');
    document.getElementById('pinPage').classList.add('hidden');
    document.getElementById('authPage').classList.remove('hidden');
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
}

function showApp() {
    const settings = getSettings();
    if (settings.appPin) {
        document.getElementById('authPage').classList.add('hidden');
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('pinPage').classList.remove('hidden');
        verifyPinMode = true;
        document.getElementById('pinPrompt').textContent = t('enterPin') || 'Zadej PIN kód';
        currentPinInput = '';
        const cpb = document.getElementById('cancelPinBtn');
        if (cpb) cpb.classList.add('hidden');
        renderPinDots();
        return;
    }
    showAppInternal();
}

function showAppInternal() {
    document.getElementById('pinPage').classList.add('hidden');
    document.getElementById('authPage').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');

    const settings    = getSettings();
    const displayName = settings.name || currentUser.name || currentUser.username;
    document.getElementById('userAvatar').textContent = displayName.charAt(0).toUpperCase();

    const now = new Date();
    if (currentLang === 'cs') {
        const days = ['Neděle','Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota'];
        document.getElementById('currentDate').textContent =
            `${days[now.getDay()]} ${now.getDate()}.\u00a0${now.getMonth()+1}.`;
    } else {
        document.getElementById('currentDate').textContent =
            now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }

    applyLanguage();

    const theme = load('ksr_theme', 'dark');
    applyTheme(theme);

    checkSubscriptions();
    showPage('dashboard');
}

// ===================================================
//  NAVIGACE
// ===================================================
function showPage(name) {
    document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.classList.add('hidden'); });
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const page = document.getElementById(`${name}Page`);
    if (page) { page.classList.remove('hidden'); page.classList.add('active'); }

    const nav = document.querySelector(`.nav-item[data-page="${name}"]`);
    if (nav) nav.classList.add('active');

    if (name === 'dashboard')    loadDashboard();
    if (name === 'transactions') loadTransactions();
    if (name === 'goals')        loadGoals();
    if (name === 'budget')       loadBudgets();
    if (name === 'subscriptions')loadSubscriptions();
    if (name === 'settings')     initSettingsPage();

    return false;
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('themeIcon').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    save('ksr_theme', next);
    const active = document.querySelector('.page.active');
    if (active && active.id === 'dashboardPage') { updateDashboardChart(); drawPieChart(); }
}

// ===================================================
//  KLÁVESOVÉ ZKRATKY
// ===================================================
document.addEventListener('keydown', (e) => {
    if (!currentUser) return;
    const tag = document.activeElement.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    const anyOpen = [...document.querySelectorAll('.modal')].some(m => !m.classList.contains('hidden'));
    if (e.key === 'n' || e.key === 'N') { if (!anyOpen) openTransactionModal(); }
    if (e.key === '/') {
        e.preventDefault();
        const s = document.getElementById('searchInput');
        if (s) { showPage('transactions'); setTimeout(() => s.focus(), 100); }
    }
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal:not(.hidden)').forEach(m => {
            if (m.id !== 'confirmModal') m.classList.add('hidden');
        });
    }
});

// ===================================================
//  FINANČNÍ SKÓRE
// ===================================================
function calculateFinancialScore() {
    const transactions = getTransactions();
    const budgets      = getBudgets();
    if (transactions.length === 0) return { score: 0, label: t('scoreLow'), emoji: '🤔' };

    const income   = transactions.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    if (income === 0) return { score: 0, label: t('scoreLow'), emoji: '😅' };

    const savingsRate = Math.max(0, (income - expenses) / income * 100);
    let score = 0;

    // spoření (0–50 bodů)
    score += Math.min(50, savingsRate * 1.2);

    // konzistence — kolik měsíců má záznamy (0–20 bodů)
    const months = new Set(transactions.map(t => monthKey(t.date)));
    score += Math.min(20, months.size * 5);

    // dodržování limitů (0–30 bodů)
    const now   = new Date();
    const curMk = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const curBudgets = budgets.filter(b => b.month === curMk);
    if (curBudgets.length > 0) {
        let ok = 0;
        curBudgets.forEach(b => {
            const spent = transactions
                .filter(t => t.type === 'expense' && t.category === b.category && monthKey(t.date) === curMk)
                .reduce((s, t) => s + t.amount, 0);
            if (spent <= b.amount) ok++;
        });
        score += (ok / curBudgets.length) * 30;
    } else {
        score += 15;
    }

    score = Math.round(Math.min(100, Math.max(0, score)));

    let label, emoji;
    if (score <= 20) { label = t('scoreLow');    emoji = '😬'; }
    else if (score <= 40) { label = t('scoreMedLow'); emoji = '🛒'; }
    else if (score <= 60) { label = t('scoreMed');    emoji = '🤷'; }
    else if (score <= 80) { label = t('scoreGood');   emoji = '💪'; }
    else                   { label = t('scoreGreat');  emoji = '🚀'; }

    return { score, label, emoji };
}

// ===================================================
//  FINANČNÍ OSOBNOST
// ===================================================
function getPersonality() {
    const transactions = getTransactions();
    if (transactions.length < 3) return null;

    const income   = transactions.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    if (income === 0) return null;

    const savingsRate = (income - expenses) / income * 100;
    const hasInvestment = transactions.some(t => t.category === 'c3' && t.type === 'income');

    if (hasInvestment) return t('personalityInvestor');
    if (savingsRate >= 30) return t('personalitySaver');
    if (savingsRate >= 10) return t('personalityBalanced');
    return t('personalitySpender');
}

// ===================================================
//  CHYTRÉ POSTŘEHY
// ===================================================
function generateInsights() {
    const transactions = getTransactions();
    const categories   = getCategories();
    const insights     = [];

    const now   = new Date();
    const curMk = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const thisMonthExp = transactions.filter(t => t.type === 'expense' && monthKey(t.date) === curMk);

    // 1. Největší kategorie výdajů
    if (thisMonthExp.length > 0) {
        const catTotals = {};
        thisMonthExp.forEach(t => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
        const [topId, topAmt] = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];
        const cat = categories.find(c => c.id === topId);
        if (cat) {
            const catName = getCatName(cat);
            insights.push({
                icon: '📊',
                text: currentLang === 'cs'
                    ? `Tento měsíc nejvíc utrácíš za <strong>${catName}</strong> — celkem ${formatMoney(topAmt)}.`
                    : `This month your biggest spend is <strong>${catName}</strong> — total ${formatMoney(topAmt)}.`
            });
        }
    }

    // 2. Projekce ročních úspor
    const income   = transactions.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance  = income - expenses;
    if (balance > 0 && income > 0) {
        insights.push({
            icon: '💰',
            text: currentLang === 'cs'
                ? `Kdybys udržel tempo, za rok budeš mít navíc přibližně <strong>${formatMoney(balance * 12)}</strong>.`
                : `At this rate, you'll have an extra <strong>${formatMoney(balance * 12)}</strong> in a year.`
        });
    } else if (balance < 0) {
        insights.push({
            icon: '⚠️',
            text: currentLang === 'cs'
                ? `Utrácíš víc, než vyděláváš. Každý měsíc to stojí <strong>${formatMoney(Math.abs(balance))}</strong>.`
                : `You're spending more than you earn. That's <strong>${formatMoney(Math.abs(balance))}</strong> a month in the red.`
        });
    }

    // 3. Největší výdaj tohoto měsíce
    if (thisMonthExp.length > 0) {
        const biggest = [...thisMonthExp].sort((a, b) => b.amount - a.amount)[0];
        insights.push({
            icon: '🎯',
            text: currentLang === 'cs'
                ? `Tvůj největší výdaj tento měsíc: <strong>${escapeHtml(biggest.description)}</strong> za ${formatMoney(biggest.amount)}.`
                : `Biggest expense this month: <strong>${escapeHtml(biggest.description)}</strong> at ${formatMoney(biggest.amount)}.`
        });
    }

    if (insights.length === 0) {
        insights.push({
            icon: '👋',
            text: currentLang === 'cs'
                ? 'Přidej transakce a uvidíš tady chytré postřehy o svých financích!'
                : 'Add some transactions and you\'ll see smart insights here!'
        });
    }

    return insights;
}

// ===================================================
//  DASHBOARD
// ===================================================
function loadDashboard() {
    const transactions = getTransactions();
    const settings     = getSettings();
    const displayName  = settings.name || currentUser.name || currentUser.username;

    document.getElementById('greetingMsg').textContent = getGreeting(displayName);

    const income   = transactions.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance  = income - expenses;

    // Hero balance
    const balEl  = document.getElementById('heroBalance');
    const sign   = balance >= 0 ? '<span class="sign-positive">+</span>' : '<span class="sign-negative">−</span>';
    balEl.innerHTML = `${sign}${formatMoney(balance)}`;

    document.getElementById('heroIncome').textContent   = formatMoney(income);
    document.getElementById('heroExpenses').textContent = formatMoney(expenses);

    // Trend
    const now = new Date();
    const curMk = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMk = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

    const curExp = transactions.filter(t => t.type === 'expense' && monthKey(t.date) === curMk).reduce((s,t)=>s+t.amount, 0);
    const prevExp = transactions.filter(t => t.type === 'expense' && monthKey(t.date) === prevMk).reduce((s,t)=>s+t.amount, 0);
    const trendEl = document.getElementById('heroTrend');
    if (trendEl) {
        if (prevExp === 0 && curExp === 0) {
            trendEl.style.display = 'none';
        } else {
            trendEl.style.display = 'flex';
            const diff = curExp - prevExp;
            if (diff > 0) {
                const pct = prevExp > 0 ? Math.round((diff / prevExp) * 100) : 100;
                trendEl.className = 'hero-trend down';
                trendEl.innerHTML = `<i class="fas fa-arrow-trend-up"></i> ${currentLang === 'cs' ? `O ${pct} % vyšší výdaje než v ${monthLabel(prevMk)}` : `${pct}% more expenses than ${monthLabel(prevMk)}`}`;
            } else if (diff < 0) {
                const pct = prevExp > 0 ? Math.round((Math.abs(diff) / prevExp) * 100) : 100;
                trendEl.className = 'hero-trend up';
                trendEl.innerHTML = `<i class="fas fa-arrow-trend-down"></i> ${currentLang === 'cs' ? `O ${pct} % nižší výdaje než v ${monthLabel(prevMk)}` : `${pct}% fewer expenses than ${monthLabel(prevMk)}`}`;
            } else {
                trendEl.className = 'hero-trend';
                trendEl.style.color = 'var(--text-muted)';
                trendEl.innerHTML = `<i class="fas fa-minus"></i> ${currentLang === 'cs' ? `Stejné výdaje jako minulý měsíc` : `Same expenses as last month`}`;
            }
        }
    }

    // Osobnost
    const personality = getPersonality();
    const badge = document.getElementById('personalityBadge');
    badge.textContent = personality || '';
    badge.style.display = personality ? 'block' : 'none';

    // Finanční skóre
    const { score, label, emoji } = calculateFinancialScore();
    document.getElementById('scoreValue').textContent = score;
    document.getElementById('scoreDesc').textContent  = label;
    document.getElementById('scoreEmoji').textContent = emoji;
    setTimeout(() => {
        document.getElementById('scoreFill').style.width = `${score}%`;
    }, 200);

    // Postřehy
    const insightSection = document.getElementById('insightCards');
    const insights = generateInsights();
    insightSection.innerHTML = insights.map(ins => `
        <div class="insight-card">
            <span class="insight-icon">${ins.icon}</span>
            <p class="insight-text">${ins.text}</p>
        </div>`).join('');

    updateDashboardChart();
    drawPieChart();
    loadRecentTransactions();
    initObserver();
}

function updateDashboardChart() {
    const months = parseInt(document.getElementById('chartPeriod').value);
    const transactions = getTransactions();
    const now = new Date();
    const labels = [], incomeData = [], expenseData = [];

    for (let i = months - 1; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        labels.push(currentLang === 'cs'
            ? `${t('months')[d.getMonth()].slice(0, 3)}\u00a0${String(d.getFullYear()).slice(2)}`
            : d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
        );
        const filter = (type) => transactions
            .filter(t => {
                const td = new Date(t.date);
                return t.type === type && td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear();
            })
            .reduce((s, t) => s + t.amount, 0);
        incomeData.push(filter('income'));
        expenseData.push(filter('expense'));
    }

    drawBarChart('barChart', labels, incomeData, expenseData);
}

function drawBarChart(canvasId, labels, incomeData, expenseData) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const isDark  = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
    const textClr = isDark ? '#475569' : '#94a3b8';
    const gridClr = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';

    const W = canvas.parentElement.clientWidth - 40;
    const H = canvas.height;
    canvas.width = W;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    const pad  = { top: 14, right: 14, bottom: 38, left: 60 };
    const cW   = W - pad.left - pad.right;
    const cH   = H - pad.top - pad.bottom;
    const maxV = Math.max(...incomeData, ...expenseData, 1);

    // grid
    for (let i = 0; i <= 4; i++) {
        const y = pad.top + (cH / 4) * i;
        ctx.strokeStyle = gridClr; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();

        const val = maxV * (1 - i / 4);
        ctx.fillStyle = textClr; ctx.font = '10px Segoe UI'; ctx.textAlign = 'right';
        const lbl = val >= 1000
            ? (currentLang === 'cs' ? `${(val/1000).toFixed(0)}\u00a0tis.` : `${(val/1000).toFixed(0)}k`)
            : val.toFixed(0);
        ctx.fillText(lbl, pad.left - 6, y + 4);
    }

    const groupW = cW / labels.length;
    const barW   = Math.min(groupW * 0.26, 22);
    const gap    = barW * 0.25;

    labels.forEach((label, i) => {
        const cx = pad.left + groupW * i + groupW / 2;

        // income bar
        const ih = (incomeData[i] / maxV) * cH || 2;
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(cx - barW - gap, pad.top + cH - ih, barW, ih, [4, 4, 0, 0]);
        ctx.fill();

        // expense bar
        const eh = (expenseData[i] / maxV) * cH || 2;
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.roundRect(cx + gap, pad.top + cH - eh, barW, eh, [4, 4, 0, 0]);
        ctx.fill();

        ctx.fillStyle = textClr; ctx.font = '10px Segoe UI'; ctx.textAlign = 'center';
        ctx.fillText(label, cx, H - pad.bottom + 16);
    });

    // legend
    [[`#10b981`, t('incomeLbl')], [`#f43f5e`, t('expenseLbl')]].forEach(([clr, txt], i) => {
        const x = pad.left + i * 100, y = H - 4;
        ctx.fillStyle = clr; ctx.fillRect(x, y - 9, 10, 9);
        ctx.fillStyle = textClr; ctx.font = '10px Segoe UI';
        ctx.textAlign = 'left'; ctx.fillText(txt, x + 14, y - 1);
    });

    // Tooltips
    canvas.onmousemove = (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const tooltip = document.getElementById('chartTooltip');
        if (!tooltip) return;
        
        let hovered = false;
        labels.forEach((label, i) => {
            const cx = pad.left + groupW * i + groupW / 2;
            const ih = (incomeData[i] / maxV) * cH || 2;
            const eh = (expenseData[i] / maxV) * cH || 2;
            
            const incRect = { x: cx - barW - gap, y: pad.top + cH - ih, w: barW, h: ih };
            const expRect = { x: cx + gap, y: pad.top + cH - eh, w: barW, h: eh };
            
            if (mouseX >= incRect.x && mouseX <= incRect.x + incRect.w && mouseY >= incRect.y && mouseY <= incRect.y + incRect.h) {
                tooltip.innerHTML = `<strong>${label}</strong><br>${t('incomeLbl')}: <span style="color:#10b981">${formatMoney(incomeData[i])}</span>`;
                hovered = true;
            } else if (mouseX >= expRect.x && mouseX <= expRect.x + expRect.w && mouseY >= expRect.y && mouseY <= expRect.y + expRect.h) {
                tooltip.innerHTML = `<strong>${label}</strong><br>${t('expenseLbl')}: <span style="color:#f43f5e">${formatMoney(expenseData[i])}</span>`;
                hovered = true;
            }
        });

        if (hovered) {
            tooltip.style.left = e.pageX + 10 + 'px';
            tooltip.style.top = e.pageY + 10 + 'px';
            tooltip.style.opacity = '1';
            tooltip.classList.remove('hidden');
            canvas.style.cursor = 'pointer';
        } else {
            tooltip.style.opacity = '0';
            canvas.style.cursor = 'default';
        }
    };
    canvas.onmouseleave = () => {
        const tooltip = document.getElementById('chartTooltip');
        if (tooltip) tooltip.style.opacity = '0';
    };
}

function drawPieChart() {
    const canvas = document.getElementById('pieChart');
    if (!canvas) return;

    const isDark = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
    const transactions = getTransactions();
    const categories   = getCategories();

    const totals = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
        totals[t.category] = (totals[t.category] || 0) + t.amount;
    });

    const data = Object.entries(totals)
        .map(([id, amount]) => {
            const cat = categories.find(c => c.id === id) || { color: '#475569' };
            return { name: getCatName(cat), amount, color: cat.color };
        })
        .sort((a, b) => b.amount - a.amount);

    const total = data.reduce((s, d) => s + d.amount, 0);
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2, r = Math.min(cx, cy) - 14;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    if (total === 0) {
        ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isDark ? '#1a1f2e' : 'white';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isDark ? '#475569' : '#94a3b8';
        ctx.font = 'bold 12px Segoe UI'; ctx.textAlign = 'center';
        ctx.fillText(t('noExpensesYet'), cx, cy + 4);
        document.getElementById('pieLegend').innerHTML = '';
        return;
    }

    let angle = -Math.PI / 2;
    data.forEach(item => {
        const slice = (item.amount / total) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, angle, angle + slice); ctx.closePath();
        ctx.fillStyle = item.color; ctx.fill();
        ctx.strokeStyle = isDark ? '#0d1117' : '#f1f5f9';
        ctx.lineWidth = 2; ctx.stroke();
        angle += slice;
    });

    const holeBg = isDark ? '#1a1f2e' : '#ffffff';
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
    ctx.fillStyle = holeBg; ctx.fill();

    ctx.fillStyle = isDark ? '#e2e8f0' : '#0f172a';
    ctx.font = 'bold 12px Segoe UI'; ctx.textAlign = 'center';
    ctx.fillText(formatMoney(total), cx, cy - 3);
    ctx.font = '10px Segoe UI';
    ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
    ctx.fillText(t('totalSpent'), cx, cy + 13);

    document.getElementById('pieLegend').innerHTML = data.slice(0, 6).map(item => `
        <div class="legend-item">
            <div class="legend-dot" style="background:${item.color}"></div>
            <span>${item.name}</span>
        </div>`).join('');

    // Tooltips pre pie chart
    canvas.onmousemove = (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const dx = mouseX - cx;
        const dy = mouseY - cy;
        const dist = Math.sqrt(dx*dx + dy*dy);

        const tooltip = document.getElementById('chartTooltip');
        if (!tooltip) return;
        
        if (dist > r * 0.56 && dist <= r) {
            let mAngle = Math.atan2(dy, dx);
            if (mAngle < -Math.PI / 2) mAngle += Math.PI * 2;
            let currentAngle = -Math.PI / 2;
            let hoveredIdx = -1;
            for (let i = 0; i < data.length; i++) {
                const slice = (data[i].amount / total) * Math.PI * 2;
                if (mAngle >= currentAngle && mAngle <= currentAngle + slice) {
                    hoveredIdx = i;
                    break;
                }
                currentAngle += slice;
            }
            if (hoveredIdx !== -1) {
                tooltip.innerHTML = `<strong>${data[hoveredIdx].name}</strong><br>${formatMoney(data[hoveredIdx].amount)}`;
                tooltip.style.left = e.pageX + 10 + 'px';
                tooltip.style.top = e.pageY + 10 + 'px';
                tooltip.style.opacity = '1';
                tooltip.classList.remove('hidden');
                canvas.style.cursor = 'pointer';
            } else {
                tooltip.style.opacity = '0';
                canvas.style.cursor = 'default';
            }
        } else {
            tooltip.style.opacity = '0';
            canvas.style.cursor = 'default';
        }
    };
    canvas.onmouseleave = () => {
        const tooltip = document.getElementById('chartTooltip');
        if (tooltip) tooltip.style.opacity = '0';
    };
}

function loadRecentTransactions() {
    const transactions = getTransactions();
    const categories   = getCategories();
    const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    document.getElementById('recentTransactions').innerHTML = recent.length
        ? recent.map(tr => renderTransactionItem(tr, categories)).join('')
        : emptyState('🧾', t('emptyRecent'));
}

function renderTransactionItem(tr, categories) {
    const cat  = categories.find(c => c.id === tr.category) || { color: '#64748b', icon: 'fas fa-tag' };
    const name = getCatName(cat);
    const sign = tr.type === 'income' ? '+' : '−';

    return `
    <div class="transaction-item">
        <div class="trans-icon" style="background:${cat.color}1a; color:${cat.color}">
            <i class="${cat.icon || 'fas fa-tag'}"></i>
        </div>
        <div class="trans-info">
            <div class="trans-desc">${escapeHtml(tr.description)}</div>
            <div class="trans-meta">${name} · ${formatDateShort(tr.date)}${tr.note ? ' · ' + escapeHtml(tr.note) : ''}</div>
        </div>
        <div class="trans-amount ${tr.type}">${sign}${formatMoney(tr.amount)}</div>
        <div class="trans-actions">
            <button class="action-btn edit"   onclick="editTransaction('${tr.id}')"><i class="fas fa-pen"></i></button>
            <button class="action-btn delete" onclick="deleteTransaction('${tr.id}')"><i class="fas fa-trash"></i></button>
        </div>
    </div>`;
}

function emptyState(emoji, msg, hint = '') {
    return `<div class="empty-state">
        <span class="empty-emoji">${emoji}</span>
        <p>${msg}</p>
        ${hint ? `<p class="empty-hint">${hint}</p>` : ''}
    </div>`;
}

// ===================================================
//  TRANSAKCE
// ===================================================
function loadTransactions() {
    populateFilterDropdowns();
    filterTransactions();
}

function populateFilterDropdowns() {
    const categories   = getCategories();
    const transactions = getTransactions();

    const catSel   = document.getElementById('filterCategory');
    const savedCat = catSel.value;
    catSel.innerHTML = `<option value="all">${t('allCategories')}</option>`;
    categories.forEach(c => { catSel.innerHTML += `<option value="${c.id}">${getCatName(c)}</option>`; });
    if (savedCat) catSel.value = savedCat;

    const monthSel   = document.getElementById('filterMonth');
    const savedMonth = monthSel.value;
    monthSel.innerHTML = `<option value="all">${t('allMonths')}</option>`;
    const mkSet = new Set(transactions.map(t => monthKey(t.date)));
    [...mkSet].sort().reverse().forEach(mk => {
        monthSel.innerHTML += `<option value="${mk}">${monthLabel(mk)}</option>`;
    });
    if (savedMonth) monthSel.value = savedMonth;
}

function filterTransactions() {
    const type     = document.getElementById('filterType').value;
    const category = document.getElementById('filterCategory').value;
    const month    = document.getElementById('filterMonth').value;
    const sort     = document.getElementById('sortTransactions').value;
    const search   = document.getElementById('searchInput').value.toLowerCase().trim();

    let list = getTransactions();
    if (type !== 'all')     list = list.filter(t => t.type === type);
    if (category !== 'all') list = list.filter(t => t.category === category);
    if (month !== 'all')    list = list.filter(t => monthKey(t.date) === month);
    if (search)             list = list.filter(t =>
        t.description.toLowerCase().includes(search) || (t.note && t.note.toLowerCase().includes(search))
    );

    list.sort((a, b) => {
        if (sort === 'date-desc')   return new Date(b.date) - new Date(a.date);
        if (sort === 'date-asc')    return new Date(a.date) - new Date(b.date);
        if (sort === 'amount-desc') return b.amount - a.amount;
        if (sort === 'amount-asc')  return a.amount - b.amount;
        return 0;
    });

    const categories = getCategories();
    document.getElementById('transactionsList').innerHTML = list.length
        ? list.map(tr => renderTransactionItem(tr, categories)).join('')
        : emptyState('🔍', t('emptyTransactions'));

    const totalInc = list.filter(t => t.type === 'income').reduce((s, t)  => s + t.amount, 0);
    const totalExp = list.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const net      = totalInc - totalExp;

    document.getElementById('transactionsSummary').innerHTML = `
        <span>${t('showing')} ${list.length}</span>
        <span>${t('incomeLbl')}: <strong style="color:var(--success)">${formatMoney(totalInc)}</strong></span>
        <span>${t('expenseLbl')}: <strong style="color:var(--danger)">${formatMoney(totalExp)}</strong></span>
        <span>${t('net')}: <strong style="color:${net >= 0 ? 'var(--success)' : 'var(--danger)'}">${formatMoney(net)}</strong></span>
    `;

    initObserver();
}

function openTransactionModal(id = null) {
    const form = document.getElementById('transactionForm');
    form.reset();
    document.getElementById('transactionModalTitle').textContent = id ? t('editTransactionTitle') : t('addTransactionTitle');
    document.getElementById('editTransactionId').value = id || '';
    document.getElementById('transDate').value = new Date().toISOString().split('T')[0];
    document.querySelector('input[name="transType"][value="expense"]').checked = true;
    updateCategoryOptions();

    if (id) {
        const tr = getTransactions().find(t => t.id === id);
        if (tr) {
            document.querySelector(`input[name="transType"][value="${tr.type}"]`).checked = true;
            updateCategoryOptions();
            document.getElementById('transDesc').value     = tr.description;
            document.getElementById('transAmount').value   = tr.amount;
            document.getElementById('transCategory').value = tr.category;
            document.getElementById('transDate').value     = tr.date;
            document.getElementById('transNote').value     = tr.note || '';
        }
    }

    document.getElementById('transactionModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('transDesc').focus(), 120);
}

function updateCategoryOptions() {
    const type   = document.querySelector('input[name="transType"]:checked').value;
    const cats   = getCategories().filter(c => c.type === type);
    document.getElementById('transCategory').innerHTML = cats.map(c => `<option value="${c.id}">${getCatName(c)}</option>`).join('');
}

function saveTransaction(e) {
    e.preventDefault();
    const type        = document.querySelector('input[name="transType"]:checked').value;
    const description = document.getElementById('transDesc').value.trim();
    const amount      = parseFloat(document.getElementById('transAmount').value);
    const category    = document.getElementById('transCategory').value;
    const date        = document.getElementById('transDate').value;
    const note        = document.getElementById('transNote').value.trim();
    const editId      = document.getElementById('editTransactionId').value;

    const transactions = getTransactions();
    if (editId) {
        const idx = transactions.findIndex(t => t.id === editId);
        if (idx !== -1) transactions[idx] = { ...transactions[idx], type, description, amount, category, date, note };
    } else {
        transactions.push({ id: `t_${Date.now()}`, type, description, amount, category, date, note, createdAt: new Date().toISOString() });
    }

    setUserData('transactions', transactions);
    closeModal('transactionModal');
    showToast(editId ? t('toastTransUpdated') : t('toastTransAdded'), 'success');

    const active = document.querySelector('.page.active').id;
    if (active === 'transactionsPage') loadTransactions();
    if (active === 'dashboardPage')    loadDashboard();
    if (active === 'budgetPage')       loadBudgets();
}

function editTransaction(id) { openTransactionModal(id); }

function deleteTransaction(id) {
    showConfirm(t('confirmDeleteTrans'), () => {
        setUserData('transactions', getTransactions().filter(t => t.id !== id));
        showToast(t('toastTransDeleted'));
        const active = document.querySelector('.page.active').id;
        if (active === 'transactionsPage') loadTransactions();
        if (active === 'dashboardPage')    loadDashboard();
    });
}

function exportCSV() {
    const transactions = getTransactions();
    const categories   = getCategories();
    const rows = [[t('dateLbl'), t('typeLbl'), t('descriptionLbl'), t('categoryLbl'), t('amountLbl'), t('noteLbl')]];
    [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(tr => {
        const cat = categories.find(c => c.id === tr.category);
        rows.push([tr.date, tr.type, tr.description, cat ? getCatName(cat) : tr.category, tr.type === 'expense' ? -tr.amount : tr.amount, tr.note || '']);
    });
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadFile(csv, 'kasare_transakce.csv', 'text/csv');
    showToast(t('toastCsvExported'), 'success');
}

// ===================================================
//  CÍLE (GOALS)
// ===================================================
function loadGoals() {
    const goals     = getGoals();
    const container = document.getElementById('goalsList');

    if (goals.length === 0) {
        container.innerHTML = emptyState('🎯', t('noGoals'), t('noGoalsHint'));
        return;
    }

    container.innerHTML = goals.map(g => {
        const pct       = Math.min(Math.round((g.savedAmount / g.targetAmount) * 100), 100);
        const remaining = Math.max(0, g.targetAmount - g.savedAmount);
        const complete  = pct >= 100;
        const circ      = 2 * Math.PI * 34;
        const offset    = circ * (1 - pct / 100);

        return `
        <div class="goal-card" style="--goal-color:${g.color}">
            <div class="goal-header">
                <span class="goal-emoji">${g.emoji || '🎯'}</span>
                <span class="goal-name">${escapeHtml(g.name)}</span>
            </div>
            <div class="goal-ring-wrap">
                <svg class="goal-ring" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="7"/>
                    <circle cx="40" cy="40" r="34" fill="none" stroke="${g.color}" stroke-width="7"
                        stroke-dasharray="${circ.toFixed(2)}"
                        stroke-dashoffset="${offset.toFixed(2)}"
                        stroke-linecap="round"
                        transform="rotate(-90 40 40)"
                        style="transition:stroke-dashoffset 1s ease"/>
                </svg>
                <div class="goal-stats">
                    <div class="goal-pct" style="color:${g.color}">${pct}%</div>
                    <div class="goal-amounts">
                        <strong>${formatMoney(g.savedAmount)}</strong><br>
                        z ${formatMoney(g.targetAmount)}
                    </div>
                    ${complete
                        ? `<span class="goal-complete-badge">${t('goalComplete')}</span>`
                        : `<div style="font-size:11px;color:var(--text-muted);margin-top:4px">${formatMoney(remaining)} ${t('goalRemaining')}</div>`
                    }
                </div>
            </div>
            <div class="goal-actions">
                ${!complete ? `<button class="btn btn-accent btn-sm" onclick="openAddToGoalModal('${g.id}', '${escapeHtml(g.name)}')">
                    <i class="fas fa-piggy-bank"></i> ${t('addToGoalBtn')}
                </button>` : ''}
                <button class="btn btn-outline btn-sm" onclick="openGoalModal('${g.id}')">
                    <i class="fas fa-pen"></i> ${t('editBtn')}
                </button>
                <button class="btn btn-ghost btn-sm" style="color:var(--danger)" onclick="deleteGoal('${g.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>`;
    }).join('');

    initObserver();
}

function openGoalModal(id = null) {
    const form = document.getElementById('goalForm');
    form.reset();
    document.getElementById('editGoalId').value = id || '';
    document.getElementById('goalModalTitle').textContent = id ? t('editGoalTitle') : t('setGoal');
    document.getElementById('goalEmoji').value   = '';
    document.getElementById('goalColor').value   = '#f59e0b';
    document.getElementById('goalCurrent').value = '0';

    if (id) {
        const g = getGoals().find(g => g.id === id);
        if (g) {
            document.getElementById('goalName').value    = g.name;
            document.getElementById('goalEmoji').value   = g.emoji || '';
            document.getElementById('goalColor').value   = g.color;
            document.getElementById('goalTarget').value  = g.targetAmount;
            document.getElementById('goalCurrent').value = g.savedAmount;
        }
    }

    document.getElementById('goalModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('goalName').focus(), 120);
}

function saveGoal(e) {
    e.preventDefault();
    const name        = document.getElementById('goalName').value.trim();
    const emoji       = document.getElementById('goalEmoji').value.trim() || '🎯';
    const color       = document.getElementById('goalColor').value;
    const targetAmount = parseFloat(document.getElementById('goalTarget').value);
    const savedAmount  = parseFloat(document.getElementById('goalCurrent').value) || 0;
    const editId       = document.getElementById('editGoalId').value;

    const goals = getGoals();
    if (editId) {
        const idx = goals.findIndex(g => g.id === editId);
        if (idx !== -1) goals[idx] = { ...goals[idx], name, emoji, color, targetAmount, savedAmount };
    } else {
        goals.push({ id: `g_${Date.now()}`, name, emoji, color, targetAmount, savedAmount, createdAt: new Date().toISOString() });
    }

    setUserData('goals', goals);
    closeModal('goalModal');
    showToast(t('toastGoalSaved'), 'success');
    loadGoals();
}

function deleteGoal(id) {
    showConfirm(t('confirmDeleteGoal'), () => {
        setUserData('goals', getGoals().filter(g => g.id !== id));
        showToast(t('toastGoalDeleted'));
        loadGoals();
    });
}

function openAddToGoalModal(id, name) {
    addToGoalTargetId = id;
    document.getElementById('addToGoalTitle').textContent = name;
    document.getElementById('addToGoalAmount').value = '';
    document.getElementById('addToGoalModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('addToGoalAmount').focus(), 120);
}

function confirmAddToGoal() {
    const amount = parseFloat(document.getElementById('addToGoalAmount').value);
    if (!amount || amount <= 0 || !addToGoalTargetId) return;

    const goals = getGoals();
    const idx   = goals.findIndex(g => g.id === addToGoalTargetId);
    if (idx !== -1) {
        goals[idx].savedAmount = Math.min(goals[idx].savedAmount + amount, goals[idx].targetAmount);
        setUserData('goals', goals);
    }

    addToGoalTargetId = null;
    closeModal('addToGoalModal');
    showToast(t('toastGoalProgress'), 'success');
    loadGoals();
}

// ===================================================
//  LIMITY (BUDGETS)
// ===================================================
function loadBudgets() {
    const budgets      = getBudgets();
    const transactions = getTransactions();
    const categories   = getCategories();
    const container    = document.getElementById('budgetList');

    if (budgets.length === 0) {
        container.innerHTML = emptyState('📊', t('emptyBudgets'));
        return;
    }

    container.innerHTML = budgets.map(b => {
        const cat  = categories.find(c => c.id === b.category) || { color: '#64748b' };
        const name = getCatName(cat);
        const ml   = monthLabel(b.month);
        const spent = transactions
            .filter(tr => tr.type === 'expense' && tr.category === b.category && monthKey(tr.date) === b.month)
            .reduce((s, tr) => s + tr.amount, 0);

        const pct      = Math.min((spent / b.amount) * 100, 100);
        const barColor = pct >= 100 ? 'var(--danger)' : pct >= 75 ? 'var(--warning)' : 'var(--success)';
        const status   = pct >= 100
            ? `${t('overBudgetBy')} ${formatMoney(spent - b.amount)}!`
            : pct >= 75 ? t('watchOut') : t('onTrack');

        return `
        <div class="budget-card">
            <div class="budget-card-header">
                <h3 style="color:${cat.color}">${name}</h3>
                <span class="budget-month">${ml}</span>
            </div>
            <div class="budget-amounts">
                <span class="budget-spent" style="color:${barColor}">${t('spent')}: ${formatMoney(spent)}</span>
                <span class="budget-limit">${t('budgetOf')} ${formatMoney(b.amount)}</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width:${pct}%; background:${barColor}"></div>
            </div>
            <div class="budget-status" style="color:${barColor}">${status} (${pct.toFixed(1)}%)</div>
            <div class="budget-card-actions">
                <button class="btn btn-outline btn-sm" onclick="openBudgetModal('${b.id}')">
                    <i class="fas fa-pen"></i> ${t('editBtn')}
                </button>
                <button class="btn btn-ghost btn-sm" style="color:var(--danger)" onclick="deleteBudget('${b.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>`;
    }).join('');

    initObserver();
}

function openBudgetModal(id = null) {
    const form = document.getElementById('budgetForm');
    form.reset();
    document.getElementById('editBudgetId').value = id || '';
    document.getElementById('budgetModalTitle').textContent = id ? t('editBudgetTitle') : t('setBudget');

    const cats = getCategories().filter(c => c.type === 'expense');
    document.getElementById('budgetCategory').innerHTML = cats.map(c => `<option value="${c.id}">${getCatName(c)}</option>`).join('');

    const now = new Date();
    document.getElementById('budgetMonth').value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    if (id) {
        const b = getBudgets().find(b => b.id === id);
        if (b) {
            document.getElementById('budgetCategory').value = b.category;
            document.getElementById('budgetAmount').value   = b.amount;
            document.getElementById('budgetMonth').value    = b.month;
        }
    }

    document.getElementById('budgetModal').classList.remove('hidden');
}

function saveBudget(e) {
    e.preventDefault();
    const category = document.getElementById('budgetCategory').value;
    const amount   = parseFloat(document.getElementById('budgetAmount').value);
    const month    = document.getElementById('budgetMonth').value;
    const editId   = document.getElementById('editBudgetId').value;
    const budgets  = getBudgets();

    if (editId) {
        const idx = budgets.findIndex(b => b.id === editId);
        if (idx !== -1) budgets[idx] = { ...budgets[idx], category, amount, month };
    } else {
        budgets.push({ id: `b_${Date.now()}`, category, amount, month });
    }

    setUserData('budgets', budgets);
    closeModal('budgetModal');
    showToast(t('toastBudgetSaved'), 'success');
    loadBudgets();
}

function deleteBudget(id) {
    showConfirm(t('confirmDeleteBudget'), () => {
        setUserData('budgets', getBudgets().filter(b => b.id !== id));
        showToast(t('toastBudgetDeleted'));
        loadBudgets();
    });
}

// ===================================================
//  PŘEDPLATNÁ (SUBSCRIPTIONS)
// ===================================================
function checkSubscriptions() {
    const subs = getSubscriptions();
    const trans = getTransactions();
    let updated = false;
    const nowStr = new Date().toISOString().split('T')[0];

    subs.forEach(s => {
        let next = new Date(s.nextDate);
        let nDateStr = next.toISOString().split('T')[0];
        while (nDateStr <= nowStr) {
            trans.push({
                id: `t_${Date.now()}_${Math.random()}`,
                type: 'expense',
                description: s.name,
                amount: parseFloat(s.amount),
                category: s.category,
                date: nDateStr,
                note: t('autoPaymentDesc') || 'Automatická platba předplatného',
                createdAt: new Date().toISOString()
            });
            updated = true;
            
            if (s.frequency === 'monthly') next.setMonth(next.getMonth() + 1);
            else if (s.frequency === 'yearly') next.setFullYear(next.getFullYear() + 1);
            nDateStr = next.toISOString().split('T')[0];
            s.nextDate = nDateStr;
        }
    });

    if (updated) {
        setUserData('transactions', trans);
        setUserData('subscriptions', subs);
        showToast(t('subsProcessedToast') || 'Nové automatické platby byly strženy!', 'success');
    }
}

function loadSubscriptions() {
    const subs = getSubscriptions();
    const categories = getCategories();
    const container = document.getElementById('subscriptionsList');
    
    let monthTotal = 0;
    
    if (subs.length === 0) {
        container.innerHTML = emptyState('🔄', t('emptySubs') || 'Nemáš žádná předplatná.');
        document.getElementById('subsTotalAmount').textContent = formatMoney(0);
        return;
    }

    container.innerHTML = subs.map(s => {
        const cat = categories.find(c => c.id === s.category) || { color: '#64748b', icon: 'fas fa-tag' };
        
        let subPerMonth = parseFloat(s.amount);
        if (s.frequency === 'yearly') subPerMonth = subPerMonth / 12;
        monthTotal += subPerMonth;
        
        const freqText = s.frequency === 'monthly' ? (t('monthly')||'Měsíčně') : (t('yearly')||'Ročně');
        
        return `
        <div class="sub-card reveal relative" style="overflow:hidden">
            <div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:${cat.color}"></div>
            <div class="sub-info" style="padding-left:12px">
                <strong>${escapeHtml(s.name)}</strong>
                <span><i class="${cat.icon}" style="color:${cat.color}; font-size:10px"></i> ${getCatName(cat)} • ${freqText}</span>
            </div>
            <div>
                <div class="sub-amount">${formatMoney(s.amount)}</div>
                <span class="sub-meta">${t('nextPayment')||'Další:'} ${formatDateShort(s.nextDate)}</span>
                <div class="sub-card-actions" style="justify-content:flex-end">
                    <button class="btn btn-ghost btn-sm" onclick="openSubModal('${s.id}')"><i class="fas fa-pen"></i></button>
                    <button class="btn btn-ghost btn-sm" style="color:var(--danger)" onclick="deleteSubscription('${s.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>`;
    }).join('');
    
    document.getElementById('subsTotalAmount').textContent = formatMoney(monthTotal);
    initObserver();
}

function openSubModal(id = null) {
    const form = document.getElementById('subForm');
    form.reset();
    document.getElementById('editSubId').value = id || '';
    document.getElementById('subModalTitle').textContent = id ? (t('editSubTitle')||'Upravit') : (t('addSubTitle')||'Nové předplatné');

    const cats = getCategories().filter(c => c.type === 'expense');
    document.getElementById('subCategory').innerHTML = cats.map(c => `<option value="${c.id}">${getCatName(c)}</option>`).join('');

    const now = new Date();
    document.getElementById('subDate').value = now.toISOString().split('T')[0];

    if (id) {
        const s = getSubscriptions().find(x => x.id === id);
        if (s) {
            document.getElementById('subName').value = s.name;
            document.getElementById('subAmount').value = s.amount;
            document.getElementById('subCategory').value = s.category;
            document.getElementById('subFrequency').value = s.frequency;
            document.getElementById('subDate').value = s.nextDate;
        }
    }
    document.getElementById('subModal').classList.remove('hidden');
}

function saveSubscription(e) {
    e.preventDefault();
    const id = document.getElementById('editSubId').value;
    const name = document.getElementById('subName').value.trim();
    const amount = parseFloat(document.getElementById('subAmount').value);
    const category = document.getElementById('subCategory').value;
    const frequency = document.getElementById('subFrequency').value;
    const nextDate = document.getElementById('subDate').value;
    
    if (!name || amount <= 0 || !nextDate) return;

    let subs = getSubscriptions();
    if (id) {
        const idx = subs.findIndex(x => x.id === id);
        if (idx !== -1) subs[idx] = { ...subs[idx], name, amount, category, frequency, nextDate };
    } else {
        subs.push({ id: `sub_${Date.now()}`, name, amount, category, frequency, nextDate });
    }
    
    setUserData('subscriptions', subs);
    closeModal('subModal');
    showToast(t('toastSaved')||'Uloženo', 'success');
    loadSubscriptions();
}

function deleteSubscription(id) {
    showConfirm(t('confirmDeleteSub')||'Opravdu smazat toto předplatné?', () => {
        let subs = getSubscriptions();
        subs = subs.filter(x => x.id !== id);
        setUserData('subscriptions', subs);
        loadSubscriptions();
        showToast(t('toastDeleted')||'Smazáno');
    });
}

// ===================================================
//  NASTAVENÍ
// ===================================================
function initSettingsPage() {
    const s = getSettings();
    document.getElementById('settingsName').value     = s.name || currentUser.username;
    document.getElementById('settingsCurrency').value = s.currency || 'Kč';
    document.getElementById('setupPinBtn').textContent = s.appPin ? 'Vypnout' : 'Aktivovat';
    document.getElementById('setupPinBtn').className = s.appPin ? 'btn btn-danger btn-sm' : 'btn btn-outline btn-sm';
    renderCategoriesList();
}

function saveSettings() {
    const name     = document.getElementById('settingsName').value.trim();
    const currency = document.getElementById('settingsCurrency').value;
    setUserData('settings', { ...getSettings(), name, currency });

    const display = name || currentUser.name;
    if (display) document.getElementById('userAvatar').textContent = display.charAt(0).toUpperCase();
    showToast(t('toastSettingsSaved'), 'success');
}

function renderCategoriesList() {
    document.getElementById('categoriesList').innerHTML = getCategories().map(c => `
        <div class="category-item">
            <div class="category-item-dot" style="background:${c.color}; display:flex; align-items:center; justify-content:center; color:#fff; width:16px; height:16px; border-radius:50%">
                <i class="${c.icon || 'fas fa-tag'}" style="font-size:8px"></i>
            </div>
            <span>${getCatName(c)}</span>
            <span class="category-badge">${c.type === 'income' ? t('incomeType') : t('expenseType')}</span>
            <button class="delete-cat" onclick="deleteCategory('${c.id}')"><i class="fas fa-times"></i></button>
        </div>`).join('');
}

function addCategory() {
    const name  = document.getElementById('newCategoryName').value.trim();
    const type  = document.getElementById('newCategoryType').value;
    const color = document.getElementById('newCategoryColor').value;
    const icon  = document.getElementById('newCategoryIcon')?.value || (type === 'income' ? 'fas fa-plus-circle' : 'fas fa-minus-circle');
    
    if (!name) { showToast(t('toastCatNameReq'), 'error'); return; }

    const categories = getCategories();
    categories.push({ id: `c_${Date.now()}`, name, type, color, icon });
    setUserData('categories', categories);
    document.getElementById('newCategoryName').value = '';
    renderCategoriesList();
    showToast(t('toastCatAdded'), 'success');
}

function deleteCategory(id) {
    showConfirm(t('confirmDeleteCat'), () => {
        setUserData('categories', getCategories().filter(c => c.id !== id));
        renderCategoriesList();
        showToast(t('toastCatDeleted'));
    });
}

function exportData() {
    const data = { transactions: getTransactions(), budgets: getBudgets(), goals: getGoals(), categories: getCategories(), settings: getSettings(), exportedAt: new Date().toISOString() };
    downloadFile(JSON.stringify(data, null, 2), `kasare_zaloha_${Date.now()}.json`, 'application/json');
    showToast(t('toastBackupExported'), 'success');
}

function clearAllData() {
    showConfirm(t('confirmClearAll'), () => {
        localStorage.removeItem(`ksr_${currentUser.username}`);
        showToast(t('toastDataCleared'));
        loadDashboard();
    });
}

// ===================================================
//  MODÁLY A UTILITY
// ===================================================
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

function showConfirm(message, onConfirm) {
    document.getElementById('confirmMessage').textContent = message;
    document.getElementById('confirmModal').classList.remove('hidden');
    const btn    = document.getElementById('confirmBtn');
    const newBtn = btn.cloneNode(true);
    newBtn.textContent = t('yesDelete');
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', () => { closeModal('confirmModal'); onConfirm(); });
}

let toastTimer = null;
function showToast(message, type = '') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className   = `toast${type ? ' ' + type : ''}`;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a); URL.revokeObjectURL(url);
}

// ===================================================
//  WRAPPED ENGINE
// ===================================================
let wrappedSlides = [];
let currentSlideIndex = 0;
let wrappedTimer = null;
let wrappedProgressWidth = 0;
const SLIDE_DURATION = 5000;

function computeWrappedStats() {
    const transactions = getTransactions();
    const categories = getCategories();
    
    if(transactions.length === 0) return null;
    
    let totalIn = 0, totalOut = 0;
    let outByCategory = {};
    let maxExpense = null;
    
    transactions.forEach(t => {
        if(t.type === 'income') totalIn += t.amount;
        else {
            totalOut += t.amount;
            if(!outByCategory[t.category]) outByCategory[t.category] = 0;
            outByCategory[t.category] += t.amount;
            if(!maxExpense || t.amount > maxExpense.amount) maxExpense = t;
        }
    });
    
    let topCatId = null; let maxCatAmount = 0;
    for(let cid in outByCategory) {
        if(outByCategory[cid] > maxCatAmount) { maxCatAmount = outByCategory[cid]; topCatId = cid; }
    }
    const topCat = categories.find(c => c.id === topCatId);
    
    return { totalIn, totalOut, topCat, maxCatAmount, maxExpense };
}

function playWrapped() {
    const stats = computeWrappedStats();
    if(!stats || stats.totalOut === 0) {
        showToast('Zatím nemáš dostatek dat pro Kasař Wrapped!', 'error');
        return;
    }
    
    wrappedSlides = [
        {
            bg: 'bg-gradient-1',
            html: `
                <i class="fas fa-magic" style="font-size:48px; margin-bottom:24px"></i>
                <div class="wrapped-title">Je čas na ohlédnutí...</div>
                <div class="wrapped-text">Podívali jsme se na tvé finance a objevili pár zajímavých věcí.</div>
            `
        },
        {
            bg: 'bg-gradient-2',
            html: `
                <div class="wrapped-title">Tvé peníze hodně cestovaly...</div>
                <div class="wrapped-text">Celkem jsi poslal do oběhu přes</div>
                <div class="wrapped-highlight">${formatMoney(stats.totalOut)}</div>
            `
        },
        {
            bg: 'bg-gradient-4',
            html: `
                <i class="${stats.topCat ? stats.topCat.icon : 'fas fa-star'}" style="font-size:48px; margin-bottom:24px"></i>
                <div class="wrapped-title">Kde jsi utrácel nejvíce?</div>
                <div class="wrapped-highlight" style="font-size:42px">${stats.topCat ? getCatName(stats.topCat) : 'N/A'}</div>
                <div class="wrapped-text">Stálo tě to celkem ${formatMoney(stats.maxCatAmount)}.</div>
            `
        },
        {
            bg: 'bg-gradient-3',
            html: `
                <i class="fas fa-piggy-bank" style="font-size:48px; margin-bottom:24px"></i>
                <div class="wrapped-title">A co zůstalo doma?</div>
                <div class="wrapped-text">Celkový příjem byl ${formatMoney(stats.totalIn)}.</div>
                <div class="wrapped-highlight" style="font-size:38px; margin-top:20px">${stats.totalIn > stats.totalOut ? 'Jsi v PŘEBYTKU! 🥳' : 'Jseš v MINUSU! 🥶'}</div>
                <div class="wrapped-text">${stats.totalIn > stats.totalOut ? 'Super práce, máš solidní rezervu!' : 'Pozor, tvé výdaje letos převyšovaly příjmy.'}</div>
            `
        }
    ];

    document.getElementById('wrappedOverlay').classList.remove('hidden');
    drawWrappedProgressBars();
    goToWrappedSlide(0);
}

function drawWrappedProgressBars() {
    const pc = document.getElementById('wrappedProgress');
    pc.innerHTML = wrappedSlides.map((_, i) => `
        <div class="wrapped-progress-bar">
            <div class="wrapped-progress-fill" id="wpf-${i}"></div>
        </div>
    `).join('');
}

function goToWrappedSlide(index) {
    if(index >= wrappedSlides.length) {
        closeWrapped();
        return;
    }
    if(index < 0) index = 0;
    
    currentSlideIndex = index;
    const slide = wrappedSlides[index];
    
    for(let i=0; i<wrappedSlides.length; i++) {
        document.getElementById(`wpf-${i}`).style.width = i < index ? '100%' : '0%';
    }
    
    const wc = document.getElementById('wrappedOverlay');
    wc.className = `wrapped-overlay ${slide.bg}`;
    
    const content = document.getElementById('wrappedContent');
    content.innerHTML = `<div class="wrapped-slide active">${slide.html}</div>`;
    
    wrappedProgressWidth = 0;
    clearInterval(wrappedTimer);
    
    wrappedTimer = setInterval(() => {
        wrappedProgressWidth += (100 / (SLIDE_DURATION / 30));
        document.getElementById(`wpf-${index}`).style.width = `${Math.min(wrappedProgressWidth, 100)}%`;
        if(wrappedProgressWidth >= 100) goToWrappedSlide(index + 1);
    }, 30);
}

function nextWrappedSlide() { goToWrappedSlide(currentSlideIndex + 1); }
function prevWrappedSlide() { goToWrappedSlide(currentSlideIndex - 1); }
function closeWrapped() {
    clearInterval(wrappedTimer);
    document.getElementById('wrappedOverlay').classList.add('hidden');
}

// ===================================================
//  KASAŘ BOT (AI Asistent)
// ===================================================
function toggleBotWindow() {
    const win = document.getElementById('botWindow');
    if (win.classList.contains('hidden')) {
        win.classList.remove('hidden');
        document.getElementById('botInput').focus();
    } else {
        win.classList.add('hidden');
    }
}

function handleBotSubmit(e) {
    e.preventDefault();
    const input = document.getElementById('botInput');
    const text = input.value.trim();
    if (!text) return;
    
    appendBotMessage(text, 'user');
    input.value = '';
    
    const msgList = document.getElementById('botMessages');
    const typing = document.createElement('div');
    typing.className = 'bot-typing';
    typing.id = 'botTyping';
    typing.innerHTML = '<span></span><span></span><span></span>';
    msgList.appendChild(typing);
    msgList.scrollTop = msgList.scrollHeight;
    
    setTimeout(() => {
        const reply = processAILogic(text.toLowerCase());
        const tObj = document.getElementById('botTyping');
        if (tObj) tObj.remove();
        appendBotMessage(reply, 'bot');
    }, 800 + Math.random() * 800);
}

function appendBotMessage(text, sender) {
    const msgList = document.getElementById('botMessages');
    const m = document.createElement('div');
    m.className = `bot-message ${sender}`;
    m.textContent = text;
    msgList.appendChild(m);
    msgList.scrollTop = msgList.scrollHeight;
}

// Normalizuje text - odstraní diakritiku a převede na lowercase
function normalizeText(str) {
    return str.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

const MONTHS_CS = [
    ['januar','leden','ledna'],
    ['unor','unora','unor'],
    ['brezen','brezen','brezna'],
    ['duben','dubna'],
    ['kveten','kvetna'],
    ['cerven','cervna'],
    ['cervenec','cervence'],
    ['srpen','srpna'],
    ['zari'],
    ['rijen','rijna'],
    ['listopad','listopadu'],
    ['prosinec','prosince']
];

function detectMonth(q) {
    for (let i = 0; i < MONTHS_CS.length; i++) {
        if (MONTHS_CS[i].some(alias => q.includes(alias))) return i + 1;
    }
    return null;
}

function processAILogic(rawQuery) {
    const query = normalizeText(rawQuery);
    const t = getTransactions();
    const categories = getCategories();

    // ── POZDRAVY ──────────────────────────────────────────────────────────────
    if (/(ahoj|cau|dobry den|zdravim|cus|zdar|hello|hi\b)/.test(query)) {
        return "Ahoj! 😊 Jsem Kasař Bot – tvůj osobní finanční asistent. Napiš 'pomoc' a ukážu ti, na co se mě můžeš ptát!";
    }

    // ── NÁPOVĚDA ──────────────────────────────────────────────────────────────
    if (/pomoc|pomoz|napoveda|help|co umas|co umiš|co umis/.test(query)) {
        return `Co zvládám 🤖:\n\n` +
            `📊 "jaký mám zůstatek"\n` +
            `💸 "kolik jsem utratil"\n` +
            `💰 "kolik jsem vydělal"\n` +
            `🏆 "největší útrata"\n` +
            `📈 "top 3 výdaje"\n` +
            `📅 "kolik jsem utratil v lednu"\n` +
            `🗂️ "kolik za jídlo / dopravu..."\n` +
            `📝 "přidej výdaj kafe 50"\n` +
            `📝 "přidej příjem kapesné 500"\n` +
            `🔙 "zruš poslední transakci"\n` +
            `🌙 "přepni motiv"\n` +
            `📊 "kolik transakcí mám"`;
    }

    // ── ZŮSTATEK ──────────────────────────────────────────────────────────────
    if (/(zustatek|zbytek|kolik mam|kolik mi zbyde|bilance)/.test(query)) {
        let total = 0;
        t.forEach(x => { if (x.type === 'income') total += x.amount; else total -= x.amount; });
        const emoji = total >= 0 ? '✅' : '⚠️';
        return `${emoji} Tvůj aktuální zůstatek (Příjmy − Výdaje) je ${formatMoney(total)}.`;
    }

    // ── POČET TRANSAKCÍ ───────────────────────────────────────────────────────
    if (/(kolik transakci|pocet transakci|kolik zaznamu)/.test(query)) {
        const inc = t.filter(x => x.type === 'income').length;
        const exp = t.filter(x => x.type === 'expense').length;
        return `📊 Celkem máš ${t.length} transakcí (${inc} příjmů a ${exp} výdajů).`;
    }

    // ── POSLEDNÍ TRANSAKCE ────────────────────────────────────────────────────
    if (/(posledni transakce|co jsem naposledy|posledni platba)/.test(query)) {
        if (t.length === 0) return "Zatím tu žádné transakce nejsou.";
        const last = [...t].sort((a, b) => new Date(b.createdAt||b.date) - new Date(a.createdAt||a.date))[0];
        const sign = last.type === 'expense' ? '−' : '+';
        return `🕐 Poslední transakce: "${last.description}" ${sign}${formatMoney(last.amount)} (${formatDateShort(last.date)}).`;
    }

    // ── ZRUŠIT POSLEDNÍ ───────────────────────────────────────────────────────
    if (/(zrus posledni|smaz posledni|vrat posledni|undo)/.test(query)) {
        if (t.length === 0) return "Žádná transakce ke zrušení.";
        const sorted = [...t].sort((a, b) => new Date(b.createdAt||b.date) - new Date(a.createdAt||a.date));
        const last = sorted[0];
        const remaining = t.filter(x => x.id !== last.id);
        setUserData('transactions', remaining);
        if (!document.getElementById('transactionsPage').classList.contains('hidden')) loadTransactions();
        if (!document.getElementById('dashboardPage').classList.contains('hidden')) loadDashboard();
        return `🗑️ Hotovo! Transakce "${last.description}" (${formatMoney(last.amount)}) byla smazána.`;
    }

    // ── TOP 3 VÝDAJE ──────────────────────────────────────────────────────────
    if (/(top 3|top tri|nejvetsi vydaje|top vydaje|3 nejvetsi)/.test(query)) {
        const sorted = t.filter(x => x.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 3);
        if (sorted.length === 0) return "Zatím tu žádné výdaje nejsou.";
        const lines = sorted.map((x, i) => `${i+1}. ${x.description} — ${formatMoney(x.amount)}`).join('\n');
        return `🏆 Tvoje 3 největší útraty:\n\n${lines}`;
    }

    // ── DOTAZ NA MĚSÍC ────────────────────────────────────────────────────────
    const detectedMonth = detectMonth(query);
    if (detectedMonth && /(utratil|vydal|naklady|vydaje|prisel|vydělal|prijem)/.test(query)) {
        const isIncome = /(prijem|vydělal|vydělal|prisel)/.test(query);
        const filtered = t.filter(x => {
            const d = new Date(x.date);
            return (d.getMonth() + 1) === detectedMonth && x.type === (isIncome ? 'income' : 'expense');
        });
        const total = filtered.reduce((s, x) => s + x.amount, 0);
        const mName = ['lednu','únoru','březnu','dubnu','květnu','červnu','červenci','srpnu','září','říjnu','listopadu','prosinci'][detectedMonth - 1];
        return isIncome
            ? `💰 V ${mName} jsi měl příjmy ${formatMoney(total)} (${filtered.length} transakcí).`
            : `💸 V ${mName} jsi utratil ${formatMoney(total)} (${filtered.length} transakcí).`;
    }

    // ── DOTAZ NA KATEGORII (jídlo, doprava, …) ───────────────────────────────
    const matchedCat = categories.find(c => {
        const normName = normalizeText(getCatName(c));
        return query.includes(normName) || normName.split(' ').some(w => w.length > 3 && query.includes(w));
    });
    if (matchedCat && /(kolik|za|utratil|vydaje)/.test(query)) {
        const total = t.filter(x => x.type === 'expense' && x.category === matchedCat.id)
                       .reduce((s, x) => s + x.amount, 0);
        return `🗂️ Za kategorii "${getCatName(matchedCat)}" jsi celkem utratil ${formatMoney(total)}.`;
    }

    // ── CELKOVÉ VÝDAJE ────────────────────────────────────────────────────────
    if (/(utratil|utrata|vydaj|vydaje|naklady)/.test(query)) {
        const out = t.filter(x => x.type === 'expense').reduce((s, x) => s + x.amount, 0);
        return `💸 Za celou dobu jsi v aplikaci evidoval výdaje ve výši ${formatMoney(out)}.`;
    }

    // ── NEJVĚTŠÍ ÚTRATA ───────────────────────────────────────────────────────
    if (/(nejvic|nejvetsi|nejdrazsi|max)/.test(query)) {
        const max = t.filter(x => x.type === 'expense').sort((a,b) => b.amount - a.amount)[0];
        if (max) return `🏆 Nejdražší transakce: "${max.description}" za ${formatMoney(max.amount)}!`;
        return "Zatím žádné výdaje.";
    }

    // ── PŘÍJMY ────────────────────────────────────────────────────────────────
    if (/(prijem|vydělal|zarobit|zarobil|prisel)/.test(query)) {
        const total = t.filter(x => x.type === 'income').reduce((s, x) => s + x.amount, 0);
        return `💰 Tvůj celkový evidovaný příjem je ${formatMoney(total)}. Skvělá práce!`;
    }

    // ── PŘIDAT TRANSAKCI ──────────────────────────────────────────────────────
    if (/(pridej|pridej|zapis|zadej)/.test(query)) {
        const match = query.match(/(pridej|zapis|zadej)\s+(vydaj|vydej|utratu|prijem)\s+(\S+)\s+(\d+)/i);
        if (match) {
            const isIncome = match[2].includes('prijem');
            const desc = match[3];
            const amount = parseFloat(match[4]);
            const cats = categories;
            const defCat = isIncome ? cats.find(c => c.type === 'income') : cats.find(c => c.type === 'expense');
            t.push({
                id: `t_${Date.now()}_bot`,
                type: isIncome ? 'income' : 'expense',
                description: desc.charAt(0).toUpperCase() + desc.slice(1),
                amount,
                category: defCat ? defCat.id : cats[0].id,
                date: new Date().toISOString().split('T')[0],
                note: 'Přidáno přes AI Asistenta',
                createdAt: new Date().toISOString()
            });
            setUserData('transactions', t);
            if (!document.getElementById('transactionsPage').classList.contains('hidden')) loadTransactions();
            if (!document.getElementById('dashboardPage').classList.contains('hidden')) loadDashboard();
            return `✅ Hotovo! "${desc.charAt(0).toUpperCase()+desc.slice(1)}" za ${formatMoney(amount)} bylo přidáno!`;
        }
        return "Napiš to takto: 'přidej výdaj kafe 50' nebo 'přidej příjem výplata 25000'.";
    }

    // ── PŘEPÍNAČ MOTIVU ───────────────────────────────────────────────────────
    if (/(motiv|vzhled|tema|tmave|bile|svetle)/.test(query)) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        applyTheme(isDark ? 'light' : 'dark');
        save('ksr_theme', isDark ? 'light' : 'dark');
        if (document.getElementById('themeSwitch')) document.getElementById('themeSwitch').checked = !isDark;
        return isDark ? "💡 Světlý motiv zapnut!" : "🌙 Tmavý motiv zapnut!";
    }

    // ── FALLBACK ──────────────────────────────────────────────────────────────
    return "Nerozumím přesně 😅 Napiš 'pomoc' a ukážu ti všechny příkazy, které zvládám!";
}

// ===================================================
//  PIN LOGIC
// ===================================================
function renderPinDots() {
    const dots = document.querySelectorAll('#pinDots .pin-dot');
    dots.forEach((dot, i) => {
        if (i < currentPinInput.length) dot.classList.add('filled');
        else dot.classList.remove('filled');
    });
}
function addPinNum(n) {
    if (currentPinInput.length < 4) {
        currentPinInput += n;
        renderPinDots();
        if (currentPinInput.length === 4) setTimeout(() => checkPinLimit(), 200);
    }
}
function delPinNum() {
    if (currentPinInput.length > 0) {
        currentPinInput = currentPinInput.slice(0, -1);
        renderPinDots();
    }
}
function checkPinLimit() {
    if (verifyPinMode) {
        const s = getSettings();
        if (currentPinInput === s.appPin) {
            verifyPinMode = false;
            showAppInternal();
        } else {
            const pc = document.querySelector('.pin-container');
            if (pc) { pc.classList.add('shake'); setTimeout(() => pc.classList.remove('shake'), 400); }
            currentPinInput = '';
            renderPinDots();
            showToast('Nesprávný PIN', 'error');
        }
    } else if (settingPinMode) {
        if (!newPinTemp) {
            newPinTemp = currentPinInput;
            currentPinInput = '';
            renderPinDots();
            document.getElementById('pinPrompt').textContent = 'Zadej PIN znovu pro kontrolu';
        } else {
            if (newPinTemp === currentPinInput) {
                const s = getSettings();
                setUserData('settings', { ...s, appPin: newPinTemp });
                settingPinMode = false;
                newPinTemp = '';
                document.getElementById('pinPage').classList.add('hidden');
                document.getElementById('mainApp').classList.remove('hidden');
                initSettingsPage();
                showToast('PIN úspěšně nastaven', 'success');
            } else {
                const pc = document.querySelector('.pin-container');
                if (pc) { pc.classList.add('shake'); setTimeout(() => pc.classList.remove('shake'), 400); }
                newPinTemp = '';
                currentPinInput = '';
                renderPinDots();
                document.getElementById('pinPrompt').textContent = 'Hesla se neshodují! Vytvoř nový PIN';
                showToast('Nesouhlasí', 'error');
            }
        }
    }
}
function togglePinSetup() {
    const s = getSettings();
    if (s.appPin) {
        showConfirm('Opravdu chcete vypnout zabezpečení PIN kódem?', () => {
            setUserData('settings', { ...s, appPin: null });
            initSettingsPage();
            showToast('PIN zámek zrušen', 'success');
        });
    } else {
        document.getElementById('mainApp').classList.add('hidden');
        document.getElementById('pinPage').classList.remove('hidden');
        settingPinMode = true; verifyPinMode = false;
        newPinTemp = ''; currentPinInput = '';
        document.getElementById('pinPrompt').textContent = 'Vytvoř nový 4místný PIN';
        const cpb = document.getElementById('cancelPinBtn');
        if (cpb) cpb.classList.remove('hidden');
        renderPinDots();
    }
}
function cancelPinSetup() {
    settingPinMode = false; currentPinInput = ''; newPinTemp = '';
    document.getElementById('pinPage').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
}

// ===================================================
//  INIT
// ===================================================
document.addEventListener('DOMContentLoaded', initAuth);
