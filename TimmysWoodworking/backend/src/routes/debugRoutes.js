import express from "express";
import mongoose from "mongoose";

const router = express.Router();

router.get("/connection", (req, res) => {
  const conn = mongoose.connection;
  res.json({
    readyState: conn.readyState,
    host: conn.hosts || null,
    client: !!conn.client,
    databases: conn.db ? true : false,
  });
});

export default router;
