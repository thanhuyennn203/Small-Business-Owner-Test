const express = require('express');
const controller = require('../controllers/category.controller');
// const auth = require('../middlewares/auth.middleware');

const router = express.Router();

// router.use(auth); 

router.get('/', controller.getCategories);
router.get('/:id', controller.getCategoryById);

module.exports = router;