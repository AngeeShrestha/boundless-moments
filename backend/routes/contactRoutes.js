router.post("/", async (req, res) => {
  await Message.create(req.body);
  res.json({ message: "Message sent" });
});
