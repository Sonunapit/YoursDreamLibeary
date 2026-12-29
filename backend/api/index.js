const app = require('../src/app');
const connectToDB = require('../src/config/db');

app.set('trust proxy', 1);

let connection;

module.exports = async (req, res) => {
  try {
    connection = connection || connectToDB();
    await connection;
  } catch (err) {
    connection = null;
    console.error('DB connect failed:', err.message);
    return res.status(500).json({ message: 'Database connect nahi hua' });
  }
  return app(req, res);
};