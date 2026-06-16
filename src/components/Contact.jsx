import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  IconButton,
  Stack,
  TextField,
  Button,
  Paper,
  useTheme,
} from "@mui/material";
import {
  Email,
  LocationOn,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
} from "@mui/icons-material";
import { motion } from "framer-motion";

const Contact = () => {
  const theme = useTheme();

  return (
    <Box id="contact" sx={{ pt: 12, pb: 4 }}>
      <Container maxWidth="lg">
        <Grid container spacing={8}>
          <Grid size={{xs:12, md:6}} >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                variant="overline"
                color="primary"
                sx={{ fontWeight: 600, letterSpacing: 1 }}
              >
                GET IN TOUCH
              </Typography>
              <Typography variant="h2" sx={{ mt: 1, mb: 4 }}>
                Contact Us
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 6, fontSize: "1.1rem" }}
              >
                Have questions about TechTalk 2026? Need help with registration
                or want to become a sponsor? We'd love to hear from you.
              </Typography>

              <Stack spacing={4}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.03)",
                      mr: 0,
                    }}
                  >
                    <LocationOn color="primary" />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1"  sx={{ fontWeight: 550}} align="centre">
                      Main Auditorium, Amal Jyothi College of Engineering
                      (AJCE), Kanjirappally, Kerala
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.03)",
                      mr: 3,
                    }}
                  >
                    <Email color="primary" />
                  </Box>
                  <Box
                  sx={{ml: 3}}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      acm@ajce.in
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.03)",
                      mr: 3,
                    }}
                  >
                    <Phone color="primary" />
                  </Box>
                  <Box
                    sx={{ml: 3}}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      +91 98765 43210
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{xs: 12, md: 6}} >
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  bgcolor:
                    theme.palette.mode === "dark"
                      ? "rgba(255,255,255,0.02)"
                      : "#ffffff",
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 4,
                  boxShadow:
                    theme.palette.mode === "light"
                      ? "0 10px 25px -5px rgba(0,0,0,0.05)"
                      : "none",
                }}
              >
                <Typography variant="h5" sx={{ mb: 4, fontWeight: 600 }}>
                  Send a Message
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{xs:12, sm:6}} >
                    <TextField
                      fullWidth
                      label="First Name"
                      variant="outlined"
                    />
                  </Grid>
                  <Grid size={{xs:12, sm:6}} >
                    <TextField fullWidth label="Last Name" variant="outlined" />
                  </Grid>
                  <Grid size={{xs:12}} >
                    <TextField
                      fullWidth
                      label="Email Address"
                      variant="outlined"
                      type="email"
                    />
                  </Grid>
                  <Grid size={{xs:12}} >
                    <TextField
                      fullWidth
                      label="Message"
                      variant="outlined"
                      multiline
                      rows={4}
                    />
                  </Grid>
                  <Grid size={{xs:12}} >
                    <Button
                      variant="contained"
                      color="primary"
                      size="large"
                      fullWidth
                      sx={{ py: 1.5 }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Footer section */}
        <Box
          sx={{
            mt: 12,
            pt: 4,
            borderTop: `1px solid ${theme.palette.divider}`,
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            &copy; 2026 ACM AJCE Student Chapter. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: { xs: 2, md: 0 } }}>
            <IconButton color="inherit" size="small">
              <Facebook />
            </IconButton>
            <IconButton color="inherit" size="small">
              <Twitter />
            </IconButton>
            <IconButton color="inherit" size="small">
              <Instagram />
            </IconButton>
            <IconButton color="inherit" size="small">
              <LinkedIn />
            </IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
