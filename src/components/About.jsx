import React from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { Lightbulb, Code, Groups } from "@mui/icons-material";

const features = [
  {
    icon: <Lightbulb fontSize="large" color="primary" />,
    title: "Innovation Focus",
    description:
      "Explore the latest trends in technology, AI, and software engineering from industry experts.",
  },
  {
    icon: <Code fontSize="large" color="secondary" />,
    title: "Technical Deep Dives",
    description:
      "Gain practical insights into modern development stacks and architectural patterns.",
  },
  {
    icon: <Groups fontSize="large" color="primary" />,
    title: "Networking",
    description:
      "Connect with peers, mentors, and potential employers in the tech ecosystem.",
  },
];

const About = () => {
  const theme = useTheme();

  return (
    <Box
      id="about"
      sx={{ py: 12, backgroundColor: theme.palette.background.paper }}
    >
      <Container maxWidth="lg">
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
            DISCOVER THE EVENT
          </Typography>
          <Typography variant="h2" sx={{ mb: 6, mt: 1 }}>
            About TechTalk 2026
          </Typography>
        </motion.div>

        <Grid container spacing={6} sx={{alignItems :"center"}}>
          <Grid size={{xs: 12, md:6}} >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Typography
                variant="h5"
                color="text.primary"
                sx={{ mb: 3, fontWeight: 500, lineHeight: 1.6 }}
              >
                Empowering the next generation of technologists through shared
                knowledge and community.
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mb: 3, fontSize: "1.1rem", lineHeight: 1.7 }}
              >
                ACM TechTalk is the flagship technical symposium organized by
                the ACM Student Chapter of AJCE. Our mission is to bridge the
                gap between academic learning and industry practices.
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: "1.1rem", lineHeight: 1.7 }}
              >
                Whether you're a seasoned developer or just starting out,
                TechTalk provides a platform to learn, share, and grow together.
                Expect inspiring keynotes, interactive sessions, and invaluable
                networking opportunities.
              </Typography>
            </motion.div>
          </Grid>
          <Grid size={{xs:12, md:6}} >
            <Grid container spacing={3}>
              {features.map((feature, index) => (
                <Grid
                  size={{
                  xs:12,
                  sm: index === 2 ? 12 : 6,
                  md: 12,
                  }}
                  key={index}
                 
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: 4,
                        height: "100%",
                        backgroundColor:
                          theme.palette.mode === "dark"
                            ? "rgba(255,255,255,0.03)"
                            : "rgba(0,0,0,0.02)",
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 4,
                        transition: "transform 0.3s ease",
                        "&:hover": {
                          transform: "translateY(-5px)",
                          borderColor: theme.palette.primary.main,
                        },
                      }}
                    >
                      <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
