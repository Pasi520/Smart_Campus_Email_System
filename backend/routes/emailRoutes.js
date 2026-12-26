const express = require('express');
const router = express.Router();

const {createEmailAccount, findEmailAccount, changeEmailAccountStatus} = require('../controllers/emailAccountController');
router.post('/', createEmailAccount);
router.get('/:studentNo', findEmailAccount);
router.patch('/:studentNo/status', changeEmailAccountStatus);

module.exports = router;