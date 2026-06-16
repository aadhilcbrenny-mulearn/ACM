import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Stack,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { LinkedIn, Twitter, GitHub } from "@mui/icons-material";

const speakers = [
  {
    name: "Dr. Sarah Chen",
    role: "Principal AI Researcher",
    company: "TechCorp Labs",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    topic: "The Future of Generative AI",
  },
  {
    name: "James Rodriguez",
    role: "Senior Staff Engineer",
    company: "CloudScale Inc.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    topic: "Building Resilient Microservices",
  },
  {
    name: "Aisha Patel",
    role: "Lead UX Designer",
    company: "DesignFlow",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80&h=600",
    topic: "Human-Centered Design in Tech",
  },
];

const Speakers = () => {
  const theme = useTheme();

  return (
    <Box id="speakers" sx={{ py: 12 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="overline"
              color="primary"
              sx={{ fontWeight: 600, letterSpacing: 1 }}
            >
              OUR EXPERTS
            </Typography>
            <Typography variant="h2" sx={{ mt: 1 }}>
              Featured Speakers
            </Typography>
          </motion.div>
        </Box>

        <Grid container spacing={4}>
          {speakers.map((speaker, index) => (
            <Grid size={{xs:12, md:4}}  key={index} >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                style={{ height: "100%" }}
              >
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition:
                      "transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow:
                        theme.palette.mode === "dark"
                          ? `0 20px 40px -10px ${theme.palette.primary.main}40`
                          : `0 20px 40px -10px rgba(0,0,0,0.15)`,
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={speaker.image}
                    alt={speaker.name}
                    sx={{
                      aspectRatio: { xs: "4 / 3", sm: "3 / 2", md: "4 / 3" },
                      height: "auto",
                      objectFit: "cover",
                      objectPosition: "center top",
                    }}
                  />
                  <CardContent
                    sx={{
                      flexGrow: 1,
                      pt: 3,
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <Box sx={{ minHeight: { md: 124 } }}>
                      <Typography
                        variant="h5"
                        component="div"
                        sx={{ fontWeight: 700, mb: 0.5 }}
                      >
                        {speaker.name}
                      </Typography>
                      <Typography
                        variant="subtitle1"
                        color="primary.main"
                        sx={{ fontWeight: 500, mb: 0.5 }}
                      >
                        {speaker.role}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        @ {speaker.company}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        mt: "auto",
                        p: 2,
                        bgcolor:
                          theme.palette.mode === "dark"
                            ? "rgba(255,255,255,0.05)"
                            : "rgba(0,0,0,0.03)",
                        borderRadius: 2,
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: "block", mb: 0.5, fontWeight: 600 }}
                      >
                        TOPIC
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {speaker.topic}
                      </Typography>
                    </Box>

                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{
                        mt: 3,
                        pt: 2,
                        borderTop: `1px solid ${theme.palette.divider}`,
                      }}
                    >
                      <IconButton
                        size="small"
                        sx={{
                          color: "text.secondary",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        <LinkedIn fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          color: "text.secondary",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        <Twitter fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        sx={{
                          color: "text.secondary",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        <GitHub fontSize="small" />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Speakers;
