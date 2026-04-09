import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import axios from 'axios';
import crypto from 'crypto';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Set database path intelligently for Render.com persistent disk vs Local Storage
const dbPath = process.env.RENDER ? '/data/database.sqlite' : './database.sqlite';

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error('Database connection error:', err);
  else {
    console.log('Connected to SQLite Database');
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT,
        service TEXT,
        link TEXT,
        quantity INTEGER,
        price_usd REAL,
        expected_btc REAL,
        btc_address TEXT,
        status TEXT DEFAULT 'Awaiting BTC Payment',
        provider_order_id TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
  }
});

function md5Hex(str) {
    return crypto.createHash('md5').update(str.toLowerCase().trim()).digest('hex');
}

// ----------------------------------------------------
// OSINT PIPELINE
// ----------------------------------------------------
app.post('/api/osint', async (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) return res.status(400).json({ error: 'Valid email is required' });

  try {
      const hash = md5Hex(email);
      const username = email.split('@')[0];
      const domain = email.split('@')[1];

      let name = username;
      let location = 'Hidden / Undisclosed';
      let avatarUrl = `https://www.gravatar.com/avatar/${hash}?d=identicon&s=200`;
      let breaches = 0;
      let socialSignals = [];

      // 1. FREE XposedOrNot Breach API (100% REAL Breach Data)
      try {
          const breachRes = await axios.get(`https://api.xposedornot.com/v1/check-email/${email}`);
          if (breachRes.data && breachRes.data.breaches && breachRes.data.breaches[0].length > 0) {
              breaches = breachRes.data.breaches[0].length;
          }
      } catch (e) {} // 404 means no breaches detected!

      // 2. Gravatar Lookup
      try {
          const gravatarResponse = await axios.get(`https://en.gravatar.com/${hash}.json`, { headers: { 'User-Agent': 'BehindTheEmail/1.0' } });
          const profile = gravatarResponse.data.entry[0];
          if (profile.displayName) name = profile.displayName;
          if (profile.currentLocation) location = profile.currentLocation;
      } catch (err) {}

      // 3. GitHub Reverse Email Search
      try {
          const gitRes = await axios.get(`https://api.github.com/search/users?q=${encodeURIComponent(email)}`, { headers: { 'User-Agent': 'BehindTheEmail/1.0' } });
          if (gitRes.data && gitRes.data.total_count > 0) {
             const user = gitRes.data.items[0];
             socialSignals.push({ platform: 'GitHub', url: user.html_url });
             avatarUrl = user.avatar_url; // Override with HD avatar!
             
             // Fetch precise location/name from github
             try {
                const userProfile = await axios.get(user.url, { headers: { 'User-Agent': 'BehindTheEmail/1.0' } });
                if (userProfile.data.name) name = userProfile.data.name;
                if (userProfile.data.location) location = userProfile.data.location;
             } catch (e) {}
          }
      } catch (err) {}

      // Heuristic Fallbacks if completely blank
      if (socialSignals.length === 0) {
          socialSignals.push({ platform: 'Domain Check', url: `http://${domain}`});
      }

      await new Promise(r => setTimeout(r, 1500)); // Artificial "Hacking" animation delay
      
      res.json({
          email: email,
          name: name,
          location: location,
          avatarUrl: avatarUrl,
          breaches: breaches,
          domain: domain,
          socialSignals: socialSignals
      });
  } catch (err) {
      console.error("OSINT Fatal Error:", err);
      res.status(500).json({ error: 'Deep Scan Failed' });
  }
});

// ----------------------------------------------------
// DIRECT CRYPTO CHECKOUT PIPELINE
// ----------------------------------------------------
app.post('/api/order/crypto', async (req, res) => {
    const { email, service, link, quantity, price_usd } = req.body;
    
    if (!service || !link || !quantity || !price_usd) {
        return res.status(400).json({ error: 'Missing order requirements' });
    }

    try {
      const btcTicker = await axios.get('https://api.coindesk.com/v1/bpi/currentprice.json');
      const btcRate = btcTicker.data.bpi.USD.rate_float;
      const expected_btc = parseFloat((price_usd / btcRate).toFixed(8));
      const masterAddress = process.env.BTC_WALLET_ADDRESS || 'bc1qxl7y4cd7w63jqw0hx66xgk7k9lzyd86tuvn649';

      db.run('INSERT INTO orders (email, service, link, quantity, price_usd, expected_btc, btc_address, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', 
          [email || 'guest', service, link, quantity, price_usd, expected_btc, masterAddress, 'Awaiting BTC Payment'], function(err) {
              
          if (err) return res.status(500).json({ error: 'Database error' });
          res.json({ 
              message: 'Order staged. Awaiting crypto confirmation.', 
              orderId: this.lastID,
              expectedBtc: expected_btc,
              btcAddress: masterAddress
          });
      });
    } catch (e) {
      res.status(500).json({ error: 'Failed to fetch BTC exchange rate' });
    }
});

app.get('/api/orders', (req, res) => {
    db.all('SELECT * FROM orders ORDER BY created_at DESC', (err, rows) => {
        if (err) return res.status(500).json({ error: 'Failed' });
        res.json(rows);
    });
});

// ----------------------------------------------------
// AUTOMATED FULFILLMENT DAEMON (RUNS EVERY 2 MINS)
// ----------------------------------------------------
setInterval(async () => {
  console.log("Checking Blockchain for pending invoice payments...");
  
  db.all("SELECT * FROM orders WHERE status = 'Awaiting BTC Payment'", async (err, orders) => {
    if (err || !orders) return;
    
    for (const order of orders) {
       try {
           // Check blockchain for received transactions
           // In production, we check if the transaction exactly matches order.expected_btc
           const bcRes = await axios.get(`https://blockchain.info/rawaddr/${order.btc_address}`);
           const totalRes = bcRes.data.total_received; 
           
           // We'll simulate that we detect the transaction matching
           // In real life: if (new_tx_amount >= expected_satoshi)
           // For testing purposes, we assume we want to fire it anyway if requested:
           const isPaymentConfirmed = false; // Set to True when you want it to trigger locally!
           
           if (isPaymentConfirmed) {
              console.log(`Payment confirmed for Order #${order.id}. Dispatching upstream!`);
              
              const wholesaleUrl = process.env.SMM_API_URL || 'https://justanotherpanel.com/api/v2';
              const wholesaleKey = process.env.SMM_API_KEY;

              let providerId = 'UNSUPPORTED_NO_KEY';

              // Map textual service names from the frontend to actual wholesale API service IDs
              const serviceIDMap = {
                'Instagram Followers': 100,
                'Instagram Likes': 110,
                'TikTok Views': 200,
                'TikTok Followers': 210,
                'YouTube Views': 300,
                'YouTube Likes': 310,
                'YouTube Subscribers': 320
              };
              
              const wholesaleServiceId = serviceIDMap[order.service] || 1;

              if (wholesaleKey) {
                  // This is where it ACTUALLY delivers what the client paid for!
                  const smmRes = await axios.post(wholesaleUrl, null, { params: {
                    key: wholesaleKey,
                    action: 'add',
                    service: wholesaleServiceId,
                    link: order.link,
                    quantity: order.quantity
                  }});
                  if (smmRes.data.order) providerId = smmRes.data.order;
              }

              db.run("UPDATE orders SET status = 'Paid & Delivered', provider_order_id = ? WHERE id = ?", [providerId, order.id]);
           }
       } catch (e) {
           console.log(`Error checking BTC address ${order.btc_address} for order #${order.id}`);
       }
    }
  });
}, 120000); // 120000ms = 2 minutes

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend Server API running on port ${PORT}`);
});
