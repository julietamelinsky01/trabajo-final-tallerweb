import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 8, display: "flex", alignItems: "center" }}>
      <Container maxWidth="md" sx={{ textAlign: "center" }}>
        <Typography variant="h1" sx={{ fontSize: { xs: "4rem", md: "6rem" }, fontWeight: 800, mb: 2 }}>
          404
        </Typography>
        <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
          Página no encontrada
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          La página que buscas no existe o ha sido movida.
        </Typography>
        <Button variant="contained" size="large" onClick={() => navigate("/")}>
          Volver al inicio
        </Button>
      </Container>
    </Box>
  );
}
