const express = require('express');
const app = express();
app.use(express.json());

function getStatus(stock, threshold) {
    if (stock === 0) return "CRITIQUE";
    if (stock <= threshold) return "À COMMANDER";
    return "OK";
}

function getOrderQuantity(stock, threshold, isPerishable, isLocal) {
    if (stock === 0) return 50;
    if (stock > threshold) return 0;

    const map = {
        perishable: {
            local: 10,
            remote: 5
        },
        nonPerishable: {
            local: 20,
            remote: 10
        }
    };

    const type = isPerishable ? 'perishable' : 'nonPerishable';
    const zone = isLocal ? 'local' : 'remote';

    return map[type][zone];
}

function getDelay(isLocal) {
    return isLocal ? 2 : 15;
}

function applyChristmasBonus(quantity, period) {
    if (period === "Noel") {
        return quantity * 1.3;
    }
    return quantity;
}

app.post('/api/stock-alert', (req, res) => {
    const { stock, isPerishable, isLocal, period, threshold } = req.body;

    let status = getStatus(stock, threshold);
    let orderQuantity = getOrderQuantity(stock, threshold, isPerishable, isLocal);
    const delay = getDelay(isLocal);

    orderQuantity = applyChristmasBonus(orderQuantity, period);

    res.json({ status, delay, orderQuantity });
});

app.listen(3000, () => console.log('Serveur SmartWarehouse en ligne'));

module.exports = app;