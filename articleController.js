const db = require('../database');

exports.getAllArticles = (req, res) => {
    db.all("SELECT * FROM articles", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ articles: rows });
    });
};

exports.createArticle = (req, res) => {
    res.status(201).json({ message: "Test réussi" });
};