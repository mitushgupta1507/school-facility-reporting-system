exports.uploadImage = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Image uploaded successfully.",
      image: {
        public_id: req.file.filename,
        url: req.file.path,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};