const multer = require("multer");
const path = require("path");

// ميثود بتحدد مكان الحفظ بناءً على الـ route
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = "public/uploads/others"; // الافتراضي
    if (req.baseUrl.includes("categories")) {
      folder = "public/uploads/categories";
    } else if (req.baseUrl.includes("products")) {
      folder = "public/uploads/products";
    }
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    cb(
      null,
      Date.now() + "-" + file.originalname.replace(/\s+/g, "_")
    );
  },
});

// فلترة الامتدادات المسموح بها
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif/;
  const extname = allowed.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowed.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed (jpeg, jpg, png, gif)"));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter,
});

module.exports = upload;
