import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = "super-secret-demo";

let projects = [
  { id: 1, title: "Portfolio personal", body: "Sitio en React + MUI" },
  { id: 2, title: "Rest API", body: "API Node con Express" }
];

const userDb = { email: "juli@example.com", password: "123456", name: "Julieta" };

// Ruta de salud para verificar que el servidor está funcionando
app.get("/api", (req, res) => {
  res.json({ message: "API funcionando correctamente", version: "1.0.0" });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (email === userDb.email && password === userDb.password) {
    const user = { id: 1, name: userDb.name, email };
    const token = jwt.sign({ sub: user.id, email }, JWT_SECRET, { expiresIn: "2h" });
    return res.json({ user, token });
  }
  return res.status(401).json({ message: "Credenciales inválidas" });
});

function authGuard(req, res, next) {
  const auth = req.headers.authorization || "";
  const token = auth.replace("Bearer ", "");
  try {
    jwt.verify(token, JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ message: "No autorizado" });
  }
}

app.get("/api/projects", authGuard, (req, res) => res.json(projects));
app.post("/api/projects", authGuard, (req, res) => {
  const { title, body } = req.body || {};
  if (!title || !body) return res.status(400).json({ message: "title y body son requeridos" });
  const id = projects.length ? Math.max(...projects.map(p => p.id)) + 1 : 1;
  const created = { id, title, body };
  projects.push(created);
  res.status(201).json(created);
});
app.put("/api/projects/:id", authGuard, (req, res) => {
  const id = Number(req.params.id);
  const idx = projects.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ message: "No existe" });
  projects[idx] = { ...projects[idx], ...req.body, id };
  res.json(projects[idx]);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ API lista en http://localhost:${PORT}/api`));
