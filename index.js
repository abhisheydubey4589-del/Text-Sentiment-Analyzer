module.exports = async (req, res) => {
    const { text } = req.query;
    res.status(200).json({ success: true, sentiment: "Positive", confidence: "98%", original_text: text });
};
