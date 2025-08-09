import { Container, Typography, Button, Grid, Card, CardContent } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";

export default function Home() {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h3" fontWeight="bold" gutterBottom>
        Welcome to Blue Solution Company
      </Typography>
      <Typography variant="h6" color="text.secondary" paragraph>
        Your one-stop shop for mobile, laptop, CCTV, printer repairs, data recovery, 
        and website development in Chennai.
      </Typography>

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
        sx={{ backgroundColor: "#004080" }}
        href="tel:+919876543210"
      >
        Call Us
      </Button>

      <Grid container spacing={3} sx={{ mt: 4 }}>
        {["Mobile Repair", "Laptop Repair", "CCTV Installation", "Printer Repair", "Data Recovery", "Website Development"].map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service}>
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="bold">{service}</Typography>
                <Typography variant="body2" color="text.secondary">
                  High-quality and quick service at affordable prices.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
