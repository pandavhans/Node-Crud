const User = require("../models/user");
const jwt = require("jsonwebtoken");
const bcrypt =  require("bcrypt");


const Ragister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const isExist = await User.findOne({ email });
    if (isExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    const userData = await user.save();

    // Generate token
    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_TOKEN,
      { expiresIn: "1y" }
    );

    // Success response
    return res.status(201).json({
      success: true,
      message: "User successfully created",
      user: userData,
      token,
    });

  } catch (error) {
    // Error response
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// login

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Generate token
    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_TOKEN,
      { expiresIn: "1y" }
    );

    // Success response
    return res.status(200).json({
      success: true,
      message: "User login successful",
      token,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// logout
const Logout = async (req, res) => {
  try {
    // On the backend we don’t really "destroy" JWT (it’s stateless).
    // But we can instruct the client to remove it.
    return res.status(200).json({
      success: true,
      message: "User logged out successfully. Please remove token on client side."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
    Ragister,
    Login,
    Logout
}