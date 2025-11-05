import { useForm } from "react-hook-form";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { Box, Container, Paper, Typography, TextField, Button, Alert, Snackbar } from "@mui/material";
import { useState } from "react";

type Form = { email: string; password: string };

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    defaultValues: { email: "juli@example.com", password: "123456" }
  });
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(data: Form) {
    setError(null);
    setLoading(true);
    try {
      await login(data.email, data.password);
      navigate("/projects");
    } catch (e) {
      setError("Usuario o contraseña incorrectos");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 700, textAlign: "center" }}>
            Iniciar Sesión
          </Typography>
          
          <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
              label="Email"
              type="email"
              {...register("email", { 
                required: "Campo obligatorio",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Email inválido"
                }
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
              fullWidth
              autoComplete="email"
            />
            
            <TextField
              label="Contraseña"
              type="password"
              {...register("password", { 
                required: "Campo obligatorio",
                minLength: {
                  value: 4,
                  message: "Mínimo 4 caracteres"
                }
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              fullWidth
              autoComplete="current-password"
            />
            
            {error && (
              <Alert severity="error" onClose={() => setError(null)}>
                {error}
              </Alert>
            )}
            
            <Button 
              type="submit" 
              variant="contained" 
              size="large" 
              fullWidth
              disabled={loading}
              sx={{ mt: 2 }}
            >
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
