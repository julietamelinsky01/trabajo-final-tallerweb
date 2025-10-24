import { useForm } from "react-hook-form";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

type Form = { email: string; password: string };

export default function Login() {
  const { register, handleSubmit } = useForm<Form>({
    defaultValues: { email: "juli@example.com", password: "123456" }
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  async function onSubmit(data: Form) {
    try {
      await login(data.email, data.password);
      navigate("/projects");
    } catch (e) {
      alert("Usuario o contraseña incorrectos");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card">
      <input placeholder="Email" {...register("email", { required: true })} />
      <input placeholder="Contraseña" type="password" {...register("password", { required: true })} />
      <button type="submit">Iniciar sesión</button>
    </form>
  );
}
