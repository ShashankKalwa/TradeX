const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const STOCKS = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', exchange: 'NSE', region: 'IN', sector: 'Energy', currentPrice: 2985.4 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE', region: 'IN', sector: 'IT', currentPrice: 4126.75 },
  { symbol: 'INFY', name: 'Infosys', exchange: 'NSE', region: 'IN', sector: 'IT', currentPrice: 1873.2 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', exchange: 'NSE', region: 'IN', sector: 'Financials', currentPrice: 1642.9 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', exchange: 'NSE', region: 'IN', sector: 'Financials', currentPrice: 1178.35 },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', exchange: 'NSE', region: 'IN', sector: 'Telecom', currentPrice: 1387.6 },
  { symbol: 'ITC', name: 'ITC', exchange: 'NSE', region: 'IN', sector: 'FMCG', currentPrice: 438.15 },
  { symbol: 'LT', name: 'Larsen & Toubro', exchange: 'NSE', region: 'IN', sector: 'Industrials', currentPrice: 3542.8 },
  { symbol: 'SBIN', name: 'State Bank of India', exchange: 'NSE', region: 'IN', sector: 'Financials', currentPrice: 812.45 },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', exchange: 'NSE', region: 'IN', sector: 'Auto', currentPrice: 968.3 },
  { symbol: 'MARUTI', name: 'Maruti Suzuki', exchange: 'NSE', region: 'IN', sector: 'Auto', currentPrice: 12480.5 },
  { symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical', exchange: 'NSE', region: 'IN', sector: 'Pharma', currentPrice: 1778.9 },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', exchange: 'NSE', region: 'IN', sector: 'FMCG', currentPrice: 2456.7 },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', exchange: 'NSE', region: 'IN', sector: 'Industrials', currentPrice: 2941.55 },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance', exchange: 'NSE', region: 'IN', sector: 'Financials', currentPrice: 6894.25 },
  { symbol: 'ASIANPAINT', name: 'Asian Paints', exchange: 'NSE', region: 'IN', sector: 'Materials', currentPrice: 2834.6 },
  { symbol: 'TITAN', name: 'Titan Company', exchange: 'NSE', region: 'IN', sector: 'Consumer', currentPrice: 3395.85 },
  { symbol: 'WIPRO', name: 'Wipro', exchange: 'NSE', region: 'IN', sector: 'IT', currentPrice: 521.4 },
  { symbol: 'ONGC', name: 'Oil & Natural Gas Corp', exchange: 'NSE', region: 'IN', sector: 'Energy', currentPrice: 264.8 },
  { symbol: 'DRREDDY', name: "Dr. Reddy's Laboratories", exchange: 'NSE', region: 'IN', sector: 'Pharma', currentPrice: 1289.75 },
  { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', region: 'US', sector: 'Technology', currentPrice: 227.48 },
  { symbol: 'MSFT', name: 'Microsoft Corporation', exchange: 'NASDAQ', region: 'US', sector: 'Technology', currentPrice: 416.12 },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', exchange: 'NASDAQ', region: 'US', sector: 'Technology', currentPrice: 118.62 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ', region: 'US', sector: 'Technology', currentPrice: 162.45 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ', region: 'US', sector: 'Consumer', currentPrice: 183.28 },
  { symbol: 'META', name: 'Meta Platforms Inc.', exchange: 'NASDAQ', region: 'US', sector: 'Technology', currentPrice: 512.7 },
  { symbol: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ', region: 'US', sector: 'Auto', currentPrice: 216.53 },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', exchange: 'NYSE', region: 'US', sector: 'Financials', currentPrice: 208.91 },
  { symbol: 'V', name: 'Visa Inc.', exchange: 'NYSE', region: 'US', sector: 'Financials', currentPrice: 272.36 },
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', exchange: 'NYSE', region: 'US', sector: 'Energy', currentPrice: 115.84 },
  { symbol: 'KO', name: 'The Coca-Cola Company', exchange: 'NYSE', region: 'US', sector: 'Consumer', currentPrice: 63.29 },
  { symbol: 'DIS', name: 'The Walt Disney Company', exchange: 'NYSE', region: 'US', sector: 'Media', currentPrice: 89.47 }
];

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error('MONGO_URI is required. Set it in server/.env or your environment.');
  process.exit(1);
}

mongoose.connect(mongoUri)
  .then(async () => {
    const db = mongoose.connection.db;
    const ops = STOCKS.map(s => ({
      updateOne: {
        filter: { symbol: s.symbol },
        update: { $set: { ...s, isActive: true, createdAt: new Date(), updatedAt: new Date() } },
        upsert: true
      }
    }));
    await db.collection('stocks').bulkWrite(ops);
    console.log('All stocks seeded successfully!');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
