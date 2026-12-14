const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

const dealerPrices = {
    "p1": [
        { "dealer": "TechWorld", "price": 1200 },
        { "dealer": "ElectroMart", "price": 1150 },
        { "dealer": "GlobalZone", "price": 1220 }
    ],
    "p2": [
        { "dealer": "AudioPhile HQ", "price": 299 },
        { "dealer": "ElectroMart", "price": 280 }
    ],
    "p3": [
        { "dealer": "TechWorld", "price": 450 },
        { "dealer": "GlobalZone", "price": 435 }
    ],
    "p4": [
        { "dealer": "TechWorld", "price": 89 },
        { "dealer": "ElectroMart", "price": 95 },
        { "dealer": "KeyClick", "price": 85 }
    ]
};

@app.get('/api/pricing/:productId', (req, res) => {
    const productId = req.params.productId;
    if (dealerPrices[productId]) {
        res.json(dealerPrices[productId]);
    } else {
        res.status(404).json({ error: "Pricing not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Dealer Pricing Microservice (Node.js) running on http://localhost:${PORT}`);
});
