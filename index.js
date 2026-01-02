// ==============================
// SETUP
// ==============================
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Enable JSON parsing
app.use(bodyParser.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, '../frontend')));

// ==============================
// IN-MEMORY DATABASE (For now)
// Replace with real DB later
// ==============================
let users = []; // { firstname, surname, email, phone, password, balance, machines, totalReturns, history: [] }
let loggedInEmail = null;

// ==============================
// ROUTES
// ==============================

// Signup
app.post('/signup', (req, res) => {
    const { firstname, surname, email, phone, password } = req.body;
    if (users.find(u => u.email === email)) {
        return res.json({ success: false, message: 'Email already exists' });
    }
    users.push({
        firstname,
        surname,
        email,
        phone,
        password,
        balance: 0,
        machines: 0,
        totalReturns: 0,
        history: [] // transaction history
    });
    res.json({ success: true });
});

// Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.json({ success: false, message: 'Invalid credentials' });
    }
    loggedInEmail = email;
    res.json({ success: true, email });
});

// Logout
app.post('/logout', (req, res) => {
    loggedInEmail = null;
    res.json({ success: true });
});

// Fetch balance
app.get('/balance', (req, res) => {
    const user = users.find(u => u.email === loggedInEmail);
    if (!user) return res.json({ balance: 0 });
    res.json({ balance: user.balance });
});

// Claim daily return
app.post('/claim', (req, res) => {
    const user = users.find(u => u.email === loggedInEmail);
    if (!user) return res.json({ success: false, message: 'Not logged in' });

    const dailyReturn = user.machines * 50; // example: 50 per machine
    user.balance += dailyReturn;
    user.totalReturns += dailyReturn;

    // Add to history
    user.history.push({ type: 'Claim', amount: dailyReturn, date: new Date() });

    res.json({ success: true, claimed: dailyReturn, balance: user.balance });
});

// Profile update
app.put('/profile', (req, res) => {
    const user = users.find(u => u.email === loggedInEmail);
    if (!user) return res.json({ success: false, message: 'Not logged in' });

    const { firstname, surname, email, phone, password } = req.body;
    user.firstname = firstname || user.firstname;
    user.surname = surname || user.surname;
    user.email = email || user.email;
    user.phone = phone || user.phone;
    if (password) user.password = password;

    res.json({ success: true });
});

// Deposit
app.post('/deposit', (req, res) => {
    const user = users.find(u => u.email === loggedInEmail);
    if (!user) return res.json({ success: false, message: 'Not logged in' });

    const { amount } = req.body;
    if (amount <= 0) return res.json({ success: false, message: 'Invalid amount' });

    user.balance += amount;
    user.history.push({ type: 'Deposit', amount, date: new Date() });

    res.json({ success: true, balance: user.balance });
});

// Withdraw
app.post('/withdraw', (req, res) => {
    const user = users.find(u => u.email === loggedInEmail);
    if (!user) return res.json({ success: false, message: 'Not logged in' });

    const { amount, account } = req.body;
    if (!account || amount <= 0 || amount > user.balance) {
        return res.json({ success: false, message: 'Invalid withdrawal' });
    }

    user.balance -= amount;
    user.history.push({ type: 'Withdraw', amount, account, date: new Date() });

    res.json({ success: true, balance: user.balance });
});

// Transaction history
app.get('/history', (req, res) => {
    const user = users.find(u => u.email === loggedInEmail);
    if (!user) return res.json({ history: [] });
    res.json({ history: user.history });
});

// Contact form submission
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.json({ success: false, message: 'All fields are required' });
    }

    console.log('Contact form submission:', { name, email, message });
    res.json({ success: true, message: 'Message received. We will get back to you soon!' });
});

// ==============================
// START SERVER
// ==============================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});