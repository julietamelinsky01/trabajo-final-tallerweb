import { useState } from "react";
import { useForm } from "react-hook-form";
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import { useAuth } from "../auth/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

type FormData = { email: string; password: string };

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    defaultValues: { email: "", password: "" }
  });

  const onSubmit = async ({ email, password }: FormData) => {
    setError(null);
    try {
      await login(email, password);
      const redirectTo = (location.state as any)?.from ?? "/projects";
      navigate(redirectTo, { replace: true });
    } catch (e: any) {
      setError(e?.message ?? "Error de login");
    }
  };

  return (
    <Box sx={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
      <Paper elevation={3} sx={{ p: 4, width: "min(520px, 92vw)", borderRadius: 3 }}>
        <Typography variant="h4" gutterBottom>Login</Typography>

        <Stack component="form" onSubmit={handleSubmit(onSubmit)} spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            label="Email"
            type="email"
            {...register("email", { required: "El email es obligatorio" })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            label="Contraseña"
            type="password"
            {...register("password", { required: "La contraseña es obligatoria" })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
            Iniciar sesión
          </Button>

          <Typography variant="body2" color="text.secondary">
            Demo sin backend: <b>admin / 1234</b> o <b>juli@example.com / 123456</b>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
