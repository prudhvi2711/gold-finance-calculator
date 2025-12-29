const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static('public'));

app.post('/calculate', (req, res) => {
    const { amount, startDate, endDate } = req.body;

    const start = new Date(startDate);
    const end = new Date(endDate);

    // Manual Calculation for 30-day month logic
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    // Adjustment for negative day/month differences
    if (days < 0) {
        months -= 1;
        days += 30; 
    }
    if (months < 0) {
        years -= 1;
        months += 12;
    }

    // Total Days = (Total Months * 30) + remaining days
    const totalMonths = (years * 12) + months;
    const totalDays = (totalMonths * 30) + days;

    // Interest Rate: 2.5rs (2.5%) for <=5000, 2rs (2%) for >5000
    const ratePercent = (amount <= 5000) ? 2.5 : 2.0;
    
    // Formula: (Principal * Rate%) / 30 * Total Days
    const monthlyInterest = amount * (ratePercent / 100);
    const dailyInterest = monthlyInterest / 30;
    const totalInterest = dailyInterest * totalDays;
    const totalPayable = parseFloat(amount) + totalInterest;

    res.json({
        days: totalDays,
        rate: ratePercent,
        interest: totalInterest.toFixed(2),
        total: totalPayable.toFixed(2)
    });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Gold Finance App running on http://localhost:${PORT}`));