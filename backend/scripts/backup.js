require('dotenv').config();
const fs = require('fs');
const mongoose = require('mongoose');
const { EJSON } = mongoose.mongo.BSON;

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const db = mongoose.connection.db;
  const dir = `backup/${Date.now()}`;
  fs.mkdirSync(dir, { recursive: true });

  for (const { name } of await db.listCollections({}, { nameOnly: true }).toArray()) {
    const docs = await db.collection(name).find().toArray();
    fs.writeFileSync(`${dir}/${name}.json`, EJSON.stringify(docs, null, 2, { relaxed: false }));
    console.log(`${name}: ${docs.length}`);
  }

  console.log('Backup ho gaya:', dir);
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });