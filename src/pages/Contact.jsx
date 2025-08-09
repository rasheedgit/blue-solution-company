import { Container, Typography, Button } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";

export default function Contact() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Contact Us</Typography>
      <Button
        variant="contained"
        startIcon={<WhatsAppIcon />}
        sx={{ mr: 2, backgroundColor: "#25D366" }}
        href="https://wa.me/919876543210"
        target="_blank"
      >
        WhatsApp Us
      </Button>
      <Button
        variant="contained"
        startIcon={<CallIcon />}
        sx={{ mr: 2, backgroundColor: "#004080" }}
        href="tel:+919876543210"
      >
        Call Us
      </Button>
      <Button
        variant="contained"
        startIcon={<EmailIcon />}
        sx={{ backgroundColor: "#0072C6" }}
        href="mailto:info@bluesolutioncompany.com"
      >
        Email Us
      </Button>

      <Typography variant="body1" sx={{ mt: 3 }}>
        Address: 123, Main Street, Chennai, Tamil Nadu, India
      </Typography>

      <iframe
        title="Blue Solution Company Location"
        src="https://www.google.com/maps/embed?pb=!1m18..."
        width="100%"
        height="300"
        style={{ border: 0, marginTop: "20px" }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </Container>
  );
}
