import 'dotenv/config';

import express from "express";

const app = express();

app.get('/', (req, res) => {
  res.json({ ok: true, project: 'orangutan' })
})

app.listen(3000, () => console.log("Seresvidordfdsfsdfsdf onlin" + process.env.TEST_MS));
