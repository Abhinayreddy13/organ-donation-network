const express = require("express");
const router = express.Router();
const { 
  registerDonor,
  getAllDonors,
  verifyDonor
} = require("../controllers/donorController");

router.post("/register", registerDonor);
router.get("/", getAllDonors);
router.patch("/verify/:id", verifyDonor);

module.exports = router;
