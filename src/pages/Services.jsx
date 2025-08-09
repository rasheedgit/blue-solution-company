import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function Services() {
  const services = [
    "Mobile Repair",
    "Laptop & Computer Repair",
    "CCTV Installation & Maintenance",
    "Printer Repair",
    "Data Recovery",
    "Website Development"
  ];

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Our Services</Typography>
      <List>
        {services.map((service) => (
          <ListItem key={service}>
            <ListItemText primary={service} />
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
