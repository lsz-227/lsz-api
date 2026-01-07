const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res) {
  res.json({ message: 'hello world and nodejs' });
});

module.exports = router;
