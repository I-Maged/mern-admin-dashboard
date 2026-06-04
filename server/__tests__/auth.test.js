import request from "supertest";
import app from "../src/app.js";
import Role from "../src/models/Role.js";
import { connectTestDB, disconnectTestDB, clearCollections } from "./helpers/mongo.js";

beforeAll(async () => {
  await connectTestDB();
});

afterAll(async () => {
  await disconnectTestDB();
});

beforeEach(async () => {
  await clearCollections();
  await Role.create({
    name: "Editor",
    description: "Test role",
    permissions: ["manage_content"],
  });
});

describe("Auth API", () => {
  it("should register a new user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@test.com",
      password: "password123",
    });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("token");
    expect(res.body.user.name).toBe("Test User");
  });

  it("should login an existing user", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@test.com",
      password: "password123",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "test@test.com",
      password: "password123",
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  it("should reject invalid credentials", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "wrong@test.com",
      password: "wrong",
    });

    expect(res.status).toBe(401);
  });
});
