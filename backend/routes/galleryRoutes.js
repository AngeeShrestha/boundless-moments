router.get("/", async (req, res) => {
  const items = await Gallery.find();
  res.json(items);
});

router.post("/", protect, async (req, res) => {
  const item = await Gallery.create(req.body);
  res.json(item);
});
