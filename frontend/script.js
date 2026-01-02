// ==========================
// SIGNUP PAGE
// ==========================
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.onsubmit = async (e) => {
        e.preventDefault();
        const firstname = document.getElementById('firstname').value;
        const surname = document.getElementById('surname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;

        const res = await fetch('/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ firstname, surname, email, phone, password })
        });
        const data = await res.json();

        if (data.success) {
            alert('Signup successful! Please login.');
            window.location.href = 'login.html';
        } else {
            alert(data.message);
        }
    };
}

// ==========================
// LOGIN PAGE
// ==========================
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (data.success) {
            window.location.href = 'homepage.html';
        } else {
            alert(data.message);
        }
    };
}

// ==========================
// HOMEPAGE
// ==========================
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.onclick = async () => {
        await fetch('/logout', { method: 'POST' });
        window.location.href = 'login.html';
    };
}

const balanceSpan = document.getElementById('balance');
const toggleBalanceBtn = document.getElementById('toggleBalance');

const fetchBalance = async () => {
    const res = await fetch('/balance');
    const data = await res.json();
    if (balanceSpan) balanceSpan.textContent = data.balance;
};
fetchBalance();

if (toggleBalanceBtn) {
    toggleBalanceBtn.onclick = () => {
        if (balanceSpan.textContent !== '*****') {
            balanceSpan.textContent = '*****';
        } else {
            fetchBalance();
        }
    };
}

// Claim daily return button (if exists)
const claimBtn = document.getElementById('claimBtn');
if (claimBtn) {
    claimBtn.onclick = async () => {
        const res = await fetch('/claim', { method: 'POST' });
        const data = await res.json();
        if (data.success) {
            alert(`You claimed: ${data.claimed}`);
            fetchBalance();
        } else {
            alert(data.message);
        }
    };
}

// Hamburger menu toggle
const menuBtn = document.getElementById('menuBtn');
const menuContent = document.getElementById('menuContent');
if (menuBtn && menuContent) {
    menuBtn.onclick = () => {
        menuContent.classList.toggle('show');
    };
}

// Close menu on clicking outside
window.onclick = (e) => {
    if (!e.target.matches('#menuBtn')) {
        if (menuContent && menuContent.classList.contains('show')) {
            menuContent.classList.remove('show');
        }
    }
};

// ==========================
// PROFILE PAGE
// ==========================
const profileForm = document.getElementById('profileForm');
if (profileForm) {
    profileForm.onsubmit = async (e) => {
        e.preventDefault();
        const firstname = document.getElementById('firstnameInput').value;
        const surname = document.getElementById('surnameInput').value;
        const email = document.getElementById('emailInput').value;
        const phone = document.getElementById('phoneInput').value;
        const password = document.getElementById('passwordInput').value;

        const res = await fetch('/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ firstname, surname, email, phone, password })
        });
        const data = await res.json();
        if (data.success) {
            alert('Profile updated successfully!');
        } else {
            alert(data.message);
        }
    };
}

const depositBtn = document.getElementById('depositBtn');
if (depositBtn) depositBtn.onclick = () => window.location.href = 'deposit.html';

const withdrawBtn = document.getElementById('withdrawBtn');
if (withdrawBtn) withdrawBtn.onclick = () => window.location.href = 'withdrawal.html';

// ==========================
// DEPOSIT PAGE
// ==========================
const depositForm = document.getElementById('depositForm');
if (depositForm) {
    depositForm.onsubmit = async (e) => {
        e.preventDefault();
        const amount = parseFloat(document.getElementById('depositAmount').value);

        const res = await fetch('/deposit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount })
        });
        const data = await res.json();

        if (data.success) {
            alert(`Deposited: ${amount}. New balance: ${data.balance}`);
            window.location.href = 'profile.html';
        } else {
            alert(data.message);
        }
    };
}

// ==========================
// WITHDRAWAL PAGE
// ==========================
const withdrawForm = document.getElementById('withdrawForm');
if (withdrawForm) {
    withdrawForm.onsubmit = async (e) => {
        e.preventDefault();
        const amount = parseFloat(document.getElementById('withdrawAmount').value);
        const account = document.getElementById('withdrawAccount').value;

        const res = await fetch('/withdraw', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount, account })
        });
        const data = await res.json();

        if (data.success) {
            alert(`Withdrawn: ${amount}. New balance: ${data.balance}`);
            window.location.href = 'profile.html';
        } else {
            alert(data.message);
        }
    };
}

// ==========================
// HISTORY PAGE
// ==========================
const historyContainer = document.getElementById('historyContainer');
if (historyContainer) {
    (async () => {
        const res = await fetch('/history');
        const data = await res.json();
        if (data.history.length === 0) {
            historyContainer.innerHTML = '<p>No transactions yet.</p>';
        } else {
            historyContainer.innerHTML = data.history.map(h =>
                `<div class="history-item">
                    <strong>${h.type}</strong> - ${h.amount} - ${new Date(h.date).toLocaleString()}
                </div>`
            ).join('');
        }
    })();
}

// ==========================
// CONTACT PAGE
// ==========================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.onsubmit = async (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;

        const res = await fetch('/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });
        const data = await res.json();
        if (data.success) {
            alert(data.message);
            contactForm.reset();
        } else {
            alert(data.message);
        }
    };
}






