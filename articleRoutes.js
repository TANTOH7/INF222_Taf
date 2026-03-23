const express = require('express');
const router = express.Router();
const articleCtrl = require('../controllers/articleController');

router.get('/', articleCtrl.getAllArticles);
router.post('/', articleCtrl.createArticle);

module.exports = router;