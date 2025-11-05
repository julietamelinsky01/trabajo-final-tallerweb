import { useEffect, useState } from "react";
import type { Project } from "../services/projects";
import { ProjectsService } from "../services/projects";
import { useForm } from "react-hook-form";
import { Box, Container, Typography, TextField, Button, Paper, Grid, Alert, Snackbar } from "@mui/material";

export default function Projects() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const { register, handleSubmit, reset, formState: { errors }, setValue } = useForm<{ title: string; body: string }>();

  useEffect(() => {
    ProjectsService.list()
      .then(setItems)
      .catch((err) => {
        console.error("Error loading projects:", err);
        setError("Error al cargar proyectos");
      })
      .finally(() => setLoading(false));
  }, []);

  async function onCreate(data: { title: string; body: string }) {
    try {
      if (editingId) {
        // Usar PUT para actualizar
        const updated = await ProjectsService.update(editingId, data);
        setItems((prev) => prev.map(p => p.id === editingId ? updated : p));
        setEditingId(null);
        setSuccess(true);
      } else {
        // Usar POST para crear
        const created = await ProjectsService.create(data);
        setItems((prev) => [created, ...prev]);
        setSuccess(true);
      }
      reset();
      setError(null);
    } catch (err) {
      console.error("Error saving project:", err);
      setError(editingId ? "Error al actualizar proyecto" : "Error al crear proyecto");
    }
  }

  function startEdit(project: Project) {
    if (project.id) {
      setEditingId(project.id);
      setValue("title", project.title);
      setValue("body", project.body);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    reset();
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 700 }}>
          Proyectos
        </Typography>

        <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
            {editingId ? "Editar Proyecto" : "Nuevo Proyecto"}
          </Typography>
          <Box component="form" onSubmit={handleSubmit(onCreate)} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Título"
              {...register("title", { required: "Campo obligatorio", minLength: { value: 3, message: "Mínimo 3 caracteres" } })}
              error={!!errors.title}
              helperText={errors.title?.message}
              fullWidth
            />
            <TextField
              label="Descripción"
              multiline
              minRows={4}
              {...register("body", { required: "Campo obligatorio", minLength: { value: 5, message: "Mínimo 5 caracteres" } })}
              error={!!errors.body}
              helperText={errors.body?.message}
              fullWidth
            />
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button type="submit" variant="contained" size="large">
                {editingId ? "Actualizar Proyecto" : "Agregar Proyecto"}
              </Button>
              {editingId && (
                <Button type="button" variant="outlined" size="large" onClick={cancelEdit}>
                  Cancelar
                </Button>
              )}
            </Box>
          </Box>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Typography>Cargando proyectos...</Typography>
        ) : (
          <Grid container spacing={3}>
            {items.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.id}>
                <Paper elevation={2} sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column" }}>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    {p.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 2 }}>
                    {p.body}
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => startEdit(p)}
                    sx={{ alignSelf: "flex-start" }}
                  >
                    Editar
                  </Button>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}

        <Snackbar
          open={success}
          autoHideDuration={3000}
          onClose={() => setSuccess(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity="success" variant="filled" onClose={() => setSuccess(false)}>
            {editingId ? "Proyecto actualizado exitosamente" : "Proyecto creado exitosamente"}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}
