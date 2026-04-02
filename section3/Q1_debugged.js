/**
 * Section 3 - Q1: Debugged Express.js API
 * 
 * BUGS FIXED:
 * 1. SQL Injection: Replaced template literals with parameterized queries.
 * 2. Status Codes: Changed generic 200/500 to proper 404 for missing resources.
 * 3. Logic Error: Fixed incorrect ROAS calculation (was summing and dividing incorrectly).
 * 4. Error Handling: Added try/catch and distinct error messages instead of raw crash output.
 */

const express = require('express');
const { Pool } = require('pg');
const router = express.Router();
const pool = new Pool();

// BUG 1: SQL Injection vulnerability fixed using parameterized query ($1)
// BUG 2: Incorrect status code (formerly would return 200 even if empty)
router.get('/campaigns/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // SAFE: use parameterized query
        const result = await pool.query('SELECT * FROM campaigns WHERE id = $1', [id]);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Campaign not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        // BUG 4: Robust error handling
        console.error(err);
        res.status(500).json({ error: 'Internal server error while fetching campaign' });
    }
});

// BUG 3: Arithmetic Logic bug fixed for group by/sums
router.get('/client-roas/:clientId', async (req, res) => {
    try {
        const { clientId } = req.params;
        // Correct ROAS = Total Revenue / Total Spend
        const query = `
            SELECT 
                client_id, 
                SUM(revenue) as total_revenue, 
                SUM(spend) as total_spend,
                CASE WHEN SUM(spend) > 0 THEN SUM(revenue) / SUM(spend) ELSE 0 END as calculated_roas
            FROM campaign_metrics 
            WHERE client_id = $1 
            GROUP BY client_id`;
            
        const result = await pool.query(query, [clientId]);
        res.json(result.rows[0] || { calculated_roas: 0 });
    } catch (err) {
        res.status(500).json({ error: 'Error calculating metrics' });
    }
});

module.exports = router;
