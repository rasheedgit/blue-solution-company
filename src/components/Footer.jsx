import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ backgroundColor: "#004080", color: "#fff", textAlign: "center", py: 2, mt: 5 }}>
      <Typography variant="body2">
        © {new Date().getFullYear()} Blue Solution Company — All Rights Reserved
      </Typography>
    </Box>
  );
}
