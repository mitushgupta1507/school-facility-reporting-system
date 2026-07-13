const School = require("../models/School");

/**
 * @desc Create School
 * @route POST /api/schools
 * @access Private (Admin)
 */
const createSchool = async (req, res) => {
  try {
    const {
      schoolId,
      schoolName,
      principalName,
      email,
      phone,
      address,
      city,
      state,
      pincode,
      schoolType,
      board,
      website,
    } = req.body;

    const schoolExists = await School.findOne({
      $or: [{ schoolId }, { email }],
    });

    if (schoolExists) {
      return res.status(409).json({
        success: false,
        message: "School already exists.",
      });
    }

    const school = await School.create({
      schoolId,
      schoolName,
      principalName,
      email,
      phone,
      address,
      city,
      state,
      pincode,
      schoolType,
      board,
      website,
    });

    res.status(201).json({
      success: true,
      message: "School created successfully.",
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Get All Schools
 * @route GET /api/schools
 * @access Private
 */
const getSchools = async (req, res) => {
  try {
    const schools = await School.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: schools.length,
      schools,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Get Single School
 * @route GET /api/schools/:id
 * @access Private
 */
const getSchoolById = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found.",
      });
    }

    res.status(200).json({
      success: true,
      school,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Update School
 * @route PUT /api/schools/:id
 * @access Private (Admin)
 */
const updateSchool = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found.",
      });
    }

    const updatedSchool = await School.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "School updated successfully.",
      school: updatedSchool,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Delete School
 * @route DELETE /api/schools/:id
 * @access Private (Admin)
 */
const deleteSchool = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);

    if (!school) {
      return res.status(404).json({
        success: false,
        message: "School not found.",
      });
    }

    await school.deleteOne();

    res.status(200).json({
      success: true,
      message: "School deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSchool,
  getSchools,
  getSchoolById,
  updateSchool,
  deleteSchool,
};