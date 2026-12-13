import test from "node:test";
import assert from "node:assert/strict";
import { notFoundHandler, errorHandler } from "../middleware/errorHandler.js";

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

test("notFoundHandler returns 404 JSON for unknown route", () => {
  const req = { originalUrl: "/api/wrong-route" };
  const res = createMockRes();

  notFoundHandler(req, res, () => {});

  assert.equal(res.statusCode, 404);
  assert.deepEqual(res.body, {
    success: false,
    message: "Invalid URL /api/wrong-route",
  });
});

test("errorHandler returns 400 on Mongoose CastError", () => {
  const err = { name: "CastError" };
  const res = createMockRes();

  errorHandler(err, {}, res, () => {});

  assert.equal(res.statusCode, 400);
  assert.deepEqual(res.body, {
    success: false,
    message: "Invalid resource ID",
  });
});

test("errorHandler returns 409 on duplicate key error (11000)", () => {
  const err = { code: 11000 };
  const res = createMockRes();

  errorHandler(err, {}, res, () => {});

  assert.equal(res.statusCode, 409);
  assert.deepEqual(res.body, {
    success: false,
    message: "Duplicate field value",
  });
});

test("errorHandler returns 401 on expired JWT token", () => {
  const err = { name: "TokenExpiredError" };
  const res = createMockRes();

  errorHandler(err, {}, res, () => {});

  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, {
    success: false,
    message: "Invalid or Expired token",
  });
});