/**
 * @swagger
 * /api/analyze:
 *   post:
 *     summary: Upload CSV file and generate AI sales summary
 *     description: Upload a CSV file and send the generated summary to an email
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Summary generated successfully
 */



const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");

const { generateSummary } = require("../services/aiService");
const { sendEmail } = require("../services/emailService");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("file"), async (req, res) => {

try {

const email = req.body.email;
const results = [];

fs.createReadStream(req.file.path)
.pipe(csv())
.on("data", (data) => results.push(data))
.on("end", async () => {

try {

const summary = await generateSummary(results);

await sendEmail(email, summary);

res.json({
message: "Summary generated successfully",
summary
});

} catch(err) {

console.error("AI or Email error:", err);
res.status(500).json({ error: err.message });

}

});

} catch(error) {

console.error("Server error:", error);
res.status(500).json({ error: error.message });

}

});

module.exports = router;