import { useEffect, useState } from "react";
import { ProjectsApi, Project } from "../services/projects";
import { useForm } from "react-hook-form";

export default function Projects() {
  const [items, setItems] = useState<Project[]>([]);
  const { register, handleSubmit, reset } = useForm<{ title: string; body: string }>();

  useEffect(() => { ProjectsApi.list().then(setItems); }, []);

  async function onCreate(data: { title: string; body: string }) {
    const created = await ProjectsApi.create(data);
    setItems((prev) => [created, ...prev]);
    reset();
  }

  return (
    <div className="container">
      <h2>Proyectos</h2>

      <form onSubmit={handleSubmit(onCreate)} className="card">
        <input placeholder="Título" {...register("title", { required: true, minLength: 3 })} />
        <textarea placeholder="Descripción" {...register("body", { required: true, minLength: 5 })} />
        <button type="submit">Agregar</button>
      </form>

      <ul className="grid">
        {items.map(p => (
          <li key={p.id} className="card">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
