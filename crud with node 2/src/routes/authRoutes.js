const express = require("express");
const {
    Ragister,
    Login,
    Logout
} = require("../controllers/authController");


const router = express.Router()

router.post("/ragister",Ragister);
router.post("/login",Login);
router.post("/login",Logout);

module.exports = router


