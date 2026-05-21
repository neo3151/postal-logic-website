// Savings Calculator
const ordersInput = document.getElementById('orders');
const savingsInput = document.getElementById('savings');
const monthlySavings = document.getElementById('monthly-savings');
const annualSavings = document.getElementById('annual-savings');

function calculateSavings() {
    const orders = parseFloat(ordersInput.value) || 0;
    const savingsPerOrder = parseFloat(savingsInput.value) || 0;
    
    const monthly = orders * savingsPerOrder;
    const annual = monthly * 12;
    
    monthlySavings.textContent = '$' + monthly.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    annualSavings.textContent = '$' + annual.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

ordersInput.addEventListener('input', calculateSavings);
savingsInput.addEventListener('input', calculateSavings);

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
