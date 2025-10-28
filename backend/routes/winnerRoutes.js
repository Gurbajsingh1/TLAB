// const router = express.Router();
// const multer = require("multer");
// const path = require("path");
// const WinnerController = require("../controllers/winner-controller"); // ✅ correct relative path

// // 📂 Storage config for image upload
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "storage/winners"); // folder where images will be stored
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname)); // unique filename
//   },
// });

// const upload = multer({ storage });

// // 🏆 Routes
// router.post("/add-winner", upload.single("image"), WinnerController.addWinner);
// router.get("/winners", WinnerController.getAllWinners);

// module.exports = router;
