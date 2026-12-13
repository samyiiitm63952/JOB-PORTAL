import test from "node:test";
import assert from "node:assert/strict";
import { chatWithBot } from "../controllers/chat.controller.js";

const createMockRes = () => {
  const res = {
    statusCode: null,
    body: null,
    status(code) {
      res.statusCode = code;
      return res;
    },
    json(data) {
      res.body = data;
      return res;
    },
  };
  return res;
};

test("chatWithBot returns 400 when message is empty", async () => {
  const req = { body: { message: "   " } };
  const res = createMockRes();

  await chatWithBot(req, res);

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, {
    success: false,
    message: "Message is required",
  });
});
