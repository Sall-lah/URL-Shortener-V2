const express = require('express');
const router = express.Router();
const link = require('../models/URLSchema');
const crypto = require('crypto');

// Ambil "Pool" database nya
const db = require('../db.js');

// Middle Ware
router.use(express.json()); // Parses incoming JSON requests

// Check if the data is found in the database
const getSource = async (req, res, next) => {
    let detail; // <- pake let karena kalo di declare try, catch, dan finally semuanya memiliiki scope masing-masing
    try{
        detail = await db.query("SELECT original_link, click_count FROM link WHERE short_link = $1", [req.params.UID]);
        // Jika id tidak ditemukan maka kembalikan pesan bahwa id tidak ditemukan dan hentikan proses
        if (detail.rows.length === 0){
            return res.status(404).json({ massage: "Not Found" });
        }
    }
    catch(e){
        // Jika server error maka kembalikan error dan hentikan proses
        return res.status(500).json({ massage: e.massage });
    }

    // Jika UID ada maka lanjut ke route
    // return detail
    res.link_detail = detail.rows[0];
    next();
}

// Routes________________________________________________________________________

// Get all
router.get('/', async (req, res) => {
    try{
        const response = await db.query("SELECT * FROM link");
        res.json(response.rows);
    }
    catch(e){
        res.status(500).json({ massage: e.massage });
    }
});

// Create One
router.post('/', async (req, res) => {
    const original_link = req.body.source;
    const short_link = crypto.randomBytes(8).toString('base64url');
    try{
        const response = await db.query("INSERT INTO link(original_link, short_link) VALUES($1, $2) RETURNING short_link", [original_link, short_link]);
        res.status(201).json(response.rows[0]);
    }
    catch(e){
        res.status(400).json({ massage: e.massage });
    }
});

// Get One
router.get('/:UID', getSource, async (req, res) => {
    // gunakan res.detail yang dikirim dari middleware
    res.json(res.link_detail);

    // Update click_count dari link tersebut
    try{
        await db.query("UPDATE link SET click_count = $1 WHERE short_link = $2", [parseInt(res.link_detail.click_count) + 1, req.params.UID]);
    }
    catch(e){
        res.status(500).json({massage: e.massage});
    }
});


// Ignore for now
// Update One (can update one or more element from an object)
// router.patch('/:UID', getSource, async(req, res) => {
//     if(req.body.source != null){
//         res.detail.source = req.body.source;
//     }
//     try{
//         await link.updateOne({UID: req.params.UID}, res.detail);
//         res.json({ massage: "Updated URL" });
//     }
//     catch(e){
//         res.status(500).json({ massage: e.massage });
//     }
// });

// Delete One
// router.delete('/:UID', getSource, async(req, res) => {
//     try{
//         await link.deleteOne(res.detail);
//         res.json({ massage: "Deleted URL" });
//     }
//     catch(e){
//         res.status(500).json({ massage: e.massage });
//     }
// });

module.exports = router;