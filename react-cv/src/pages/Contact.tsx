import { Box, Container, Typography } from "@mui/material";
import ContactForm from "../forms/ContactForm";

export default function Contact() {
  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="md">
        <Typography variant="h4" gutterBottom sx={{ mb: 4, fontWeight: 700 }}>
          Contacto
        </Typography>
        <ContactForm />
      </Container>
    </Box>
  );
}
