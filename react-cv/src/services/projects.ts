import { http } from "../api/http";

export interface Project {
  id?: number;
  title: string;
  body: string;
}

export const ProjectsService = {
  async list(): Promise<Project[]> {
    const { data } = await http.get("/projects"); // GET a tu backend
    return data;
  },
  async create(p: Project): Promise<Project> {
    const { data } = await http.post("/projects", p); // POST
    return data;
  },
  async update(id: number, p: Project): Promise<Project> {
    const { data } = await http.put(`/projects/${id}`, p); // PUT
    return data;
  },
};
