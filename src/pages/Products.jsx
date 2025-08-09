import { Container, Typography, Grid, Card, CardMedia, CardContent, Button } from "@mui/material";

export default function Products() {
  const products = [
    { name: "Laptop", price: "₹45,000", img: "https://via.placeholder.com/200" },
    { name: "Mobile Phone", price: "₹15,000", img: "https://via.placeholder.com/200" },
    { name: "CCTV Camera", price: "₹3,500", img: "https://via.placeholder.com/200" },
  ];

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Our Products</Typography>
      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.name}>
            <Card>
              <CardMedia component="img" height="200" image={p.img} alt={p.name} />
              <CardContent>
                <Typography variant="h6">{p.name}</Typography>
                <Typography variant="body2" color="text.secondary">{p.price}</Typography>
                <Button
                  variant="contained"
                  sx={{ mt: 1, backgroundColor: "#25D366" }}
                  href="https://wa.me/919876543210"
                  target="_blank"
                >
                  Buy via WhatsApp
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
