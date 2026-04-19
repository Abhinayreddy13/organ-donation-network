const express = require("express");
const router = express.Router();
const { 
  registerRecipient,
  getAllRecipients,
  verifyRecipient
} = require("../controllers/recipientController");

router.post("/register", registerRecipient);
router.get("/", getAllRecipients);
router.patch("/verify/:id", verifyRecipient);

module.exports = router;
