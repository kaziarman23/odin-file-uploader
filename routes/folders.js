const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const upload = require("../middleware/upload");
const prisma = new PrismaClient();

// Auth middleware
function ensureLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  req.flash("error", "Please login");
  res.redirect("/auth/login");
}

// Create Folder
router.post("/create", ensureLoggedIn, async (req, res) => {
  const { name } = req.body;
  await prisma.folder.create({ data: { name, userId: req.user.id } });
  res.redirect("/folders");
});

// View folders
router.get("/", ensureLoggedIn, async (req, res) => {
  const folders = await prisma.folder.findMany({
    where: { userId: req.user.id },
  });
  res.render("folders", { folders });
});

// Upload file to folder
router.post(
  "/:folderId/upload",
  ensureLoggedIn,
  upload.single("file"),
  async (req, res) => {
    const { folderId } = req.params;
    const file = req.file;

    await prisma.file.create({
      data: {
        name: file.originalname,
        size: file.size,
        url: `/uploads/${file.filename}`, // local filesystem
        folderId: parseInt(folderId),
        userId: req.user.id,
      },
    });

    res.redirect(`/folders/${folderId}`);
  }
);

// View files in a folder
router.get("/:folderId", ensureLoggedIn, async (req, res) => {
  const { folderId } = req.params;
  const folder = await prisma.folder.findUnique({
    where: { id: parseInt(folderId) },
    include: { files: true },
  });
  res.render("folder-detail", { folder });
});

// File download
router.get("/file/:fileId/download", ensureLoggedIn, async (req, res) => {
  const { fileId } = req.params;
  const file = await prisma.file.findUnique({
    where: { id: parseInt(fileId) },
  });
  res.download(`.${file.url}`, file.name);
});

module.exports = router;
