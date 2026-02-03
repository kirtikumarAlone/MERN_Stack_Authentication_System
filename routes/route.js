const express = require('express');
const router = express.Router();
const authController = require('../Controller/authController')
const validate = require('../Middleware/validate');
const authentactionToken = require('../Middleware/auth');
const { registerSchema, loginSchema } = require('../Schema/authSchema')

router.post('/register', validate(registerSchema),authController.register)
router.post('/login', validate(loginSchema),authController.login)

router.get('/profile', authentactionToken, authController.getprofile)

module.exports = router