const { donors } = require("../data/store");

// Register Donor
exports.registerDonor = (req, res) => {
  const { name, bloodGroup, organ, location, phone } = req.body;

  if (!name || !bloodGroup || !organ || !location || !phone) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newDonor = {
    id: donors.length + 1,
    name,
    bloodGroup,
    organ,
    location,
    phone,
    status: "PENDING", // default
    createdAt: new Date(),
  };

  donors.push(newDonor);

  res.status(201).json({
    message: "Donor registered successfully",
    donor: newDonor,
  });
};
// Get all donors (Admin view)
exports.getAllDonors = (req, res) => {
  res.json(donors);
};

// Verify donor
exports.verifyDonor = (req, res) => {
  const { id } = req.params;

  const donor = donors.find(d => d.id === parseInt(id));

  if (!donor) {
    return res.status(404).json({ message: "Donor not found" });
  }

  donor.status = "VERIFIED";

  res.json({
    message: "Donor verified successfully",
    donor,
  });
};
