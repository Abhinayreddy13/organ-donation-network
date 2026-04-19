const { recipients } = require("../data/store");

// Register Recipient
exports.registerRecipient = (req, res) => {
  const { name, bloodGroup, organNeeded, location, phone } = req.body;

  if (!name || !bloodGroup || !organNeeded || !location || !phone) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newRecipient = {
    id: recipients.length + 1,
    name,
    bloodGroup,
    organNeeded,
    location,
    phone,
    status: "PENDING", // default
    createdAt: new Date(),
  };

  recipients.push(newRecipient);

  res.status(201).json({
    message: "Recipient registered successfully",
    recipient: newRecipient,
  });
};
// Get all recipients (Admin view)
exports.getAllRecipients = (req, res) => {
  res.json(recipients);
};

// Verify recipient
exports.verifyRecipient = (req, res) => {
  const { id } = req.params;

  const recipient = recipients.find(r => r.id === parseInt(id));

  if (!recipient) {
    return res.status(404).json({ message: "Recipient not found" });
  }

  recipient.status = "VERIFIED";

  res.json({
    message: "Recipient verified successfully",
    recipient,
  });
};
