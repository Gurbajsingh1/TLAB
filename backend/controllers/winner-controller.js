const Winner = require('../Models/winner-model.js');

class WinnerController {
  // ➕ Add a new winner (Admin only)
  async addWinner(req, res) {
    try {
      const { name, branch, year, achievement, description} = req.body;

      if (!name || !branch || !year || !achievement || !description) {
        return res.status(400).json({
          success: false,
          message: "All fields are required"
        });
      }

      // If image uploaded (via multer)
      const image = req.file ? req.file.path : null;

      const newWinner = new Winner({
        name,
        branch,
        year,
        image,
        description,
        achievement
      });

      await newWinner.save();

      return res.status(201).json({
        success: true,
        message: "Winner added successfully!",
        data: newWinner,
      });
    } catch (error) {
      console.error("Error adding winner:", error);
      return res.status(500).json({
        success: false,
        message: "Server error"
      });
    }
  }

  // 🏆 Get all winners
  async getAllWinners(req, res) {
    try {
      const winners = await Winner.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        data: winners,
      });
    } catch (error) {
      console.error("Error fetching winners:", error);
      return res.status(500).json({
        success: false,
        message: "Server error"
      });
    }
  }

//   // 🔍 Get single winner by ID
//   async getWinnerById(req, res) {
//     try {
//       const { id } = req.params;
//       const winner = await Winner.findById(id);

//       if (!winner) {
//         return res.status(404).json({
//           success: false,
//           message: "Winner not found"
//         });
//       }

//       return res.status(200).json({
//         success: true,
//         data: winner,
//       });
//     } catch (error) {
//       console.error("Error fetching winner:", error);
//       return res.status(500).json({
//         success: false,
//         message: "Server error"
//       });
//     }
//   }

//   // ❌ Delete winner (Admin only)
//   async deleteWinner(req, res) {
//     try {
//       const { id } = req.params;
//       const deleted = await Winner.findByIdAndDelete(id);

//       if (!deleted) {
//         return res.status(404).json({
//           success: false,
//           message: "Winner not found"
//         });
//       }

//       return res.status(200).json({
//         success: true,
//         message: "Winner deleted successfully"
//       });
//     } catch (error) {
//       console.error("Error deleting winner:", error);
//       return res.status(500).json({
//         success: false,
//         message: "Server error"
//       });
//     }
//   }
}

module.exports = new WinnerController();
