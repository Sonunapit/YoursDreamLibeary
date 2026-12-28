const { User } = require('./user.model.js');

const listUsers = () => User.find().sort({ createdAt: -1 });

module.exports = { listUsers };
