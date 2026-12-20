const User = require('../models/User');
const makeToken = require('../utils/generateToken');
const asyncHandler = require('../utils/asyncHandler');

const out = (u) => ({ _id: u._id, name: u.name, email: u.email, role: u.role });

exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email || '').toLowerCase() }).select('+password');
  if (!user || !(await user.matches(String(req.body.password || ''))))
    return res.status(401).json({ message: 'Wrong email or password.' });
  res.json({ token: makeToken(user._id), user: out(user) });
});

exports.me = (req, res) => res.json(out(req.user));
