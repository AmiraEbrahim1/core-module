// Assignment 2 - Part 2: Simple CRUD operations using the http module
// Data is read from and written to users.json with the fs module on every request.
// Run: node part2/server.js   (or: npm start)

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const USERS_FILE = path.join(__dirname, "users.json");

// ---------- helpers ----------
function readUsers() {
  if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]");
  const data = fs.readFileSync(USERS_FILE, "utf8");
  return data.trim() ? JSON.parse(data) : [];
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

function getBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

// ---------- handlers ----------

// 1) POST /user - add a new user (email must be unique)
async function addUser(req, res) {
  const { name, age, email } = await getBody(req);
  if (!name || age === undefined || !email) {
    return sendJson(res, 400, { message: "name, age and email are required" });
  }

  const users = readUsers();
  const emailExists = users.find((user) => user.email === email);
  if (emailExists) {
    return sendJson(res, 409, { message: "Email already exists." });
  }

  const maxId = users.reduce((max, u) => Math.max(max, u.id), 0);
  const newUser = { id: maxId + 1, name, age, email };
  users.push(newUser);
  writeUsers(users);

  sendJson(res, 201, { message: "User added successfully.", user: newUser });
}

// 2) PATCH /user/:id - update name, age or email
async function updateUser(req, res, id) {
  const { name, age, email } = await getBody(req);
  const users = readUsers();
  const user = users.find((u) => u.id === id);
  if (!user) {
    return sendJson(res, 404, { message: "User ID not found." });
  }

  if (email && users.find((u) => u.email === email && u.id !== id)) {
    return sendJson(res, 409, { message: "Email already exists." });
  }

  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (email !== undefined) user.email = email;
  writeUsers(users);

  sendJson(res, 200, { message: "User updated successfully.", user });
}

// 3) DELETE /user/:id - delete a user
function deleteUser(req, res, id) {
  const users = readUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return sendJson(res, 404, { message: "User ID not found." });
  }

  users.splice(index, 1);
  writeUsers(users);

  sendJson(res, 200, { message: "User deleted successfully." });
}

// 4) GET /user - get all users
function getAllUsers(req, res) {
  sendJson(res, 200, readUsers());
}

// 5) GET /user/:id - get a user by ID
function getUserById(req, res, id) {
  const user = readUsers().find((u) => u.id === id);
  if (!user) {
    return sendJson(res, 404, { message: "User not found." });
  }
  sendJson(res, 200, user);
}

// ---------- router ----------
const server = http.createServer(async (req, res) => {
  try {
    const url = req.url.split("?")[0].replace(/\/+$/, "") || "/";
    const parts = url.split("/").filter(Boolean); // e.g. ["user", "3"]
    const method = req.method;

    if (parts[0] !== "user" || parts.length > 2) {
      return sendJson(res, 404, { message: "Route not found." });
    }

    // /user
    if (parts.length === 1) {
      if (method === "POST") return await addUser(req, res);
      if (method === "GET") return getAllUsers(req, res);
      return sendJson(res, 405, { message: "Method not allowed." });
    }

    // /user/:id
    const id = Number(parts[1]);
    if (!Number.isInteger(id)) {
      return sendJson(res, 400, { message: "Invalid user ID." });
    }
    if (method === "PATCH") return await updateUser(req, res, id);
    if (method === "DELETE") return deleteUser(req, res, id);
    if (method === "GET") return getUserById(req, res, id);
    sendJson(res, 405, { message: "Method not allowed." });
  } catch (err) {
    sendJson(res, 400, { message: err.message });
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
