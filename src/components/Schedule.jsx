import React from "react";
import { Box, Container, Typography, Paper, useTheme } from "@mui/material";
import { motion } from "framer-motion";

const scheduleData = [
  { time: "09:00 AM", title: "Registration & Breakfast", type: "break" },
  {
    time: "10:00 AM",
    title: "Opening Keynote: The Future of Tech",
    type: "talk",
    speaker: "Dr. Sarah Chen",
  },
  {
    time: "11:30 AM",
    title: "Building Resilient Microservices",
    type: "talk",
    speaker: "James Rodriguez",
  },
  { time: "01:00 PM", title: "Networking Lunch", type: "break" },
  {
    time: "02:00 PM",
    title: "Human-Centered Design Workshop",
    type: "talk",
    speaker: "Aisha Patel",
  },
  {
    time: "04:00 PM",
    title: "Panel Discussion: Career Paths in Tech",
    type: "talk",
    speaker: "All Speakers",
  },
  { time: "05:30 PM", title: "Closing Remarks & Awards", type: "break" },
];

const Schedule = () => {
  const theme = useTheme();

  return (
    <Box
      id="schedule"
      sx={{ py: 12, backgroundColor: theme.palette.background.paper }}
    >
      <Container maxWidth="md">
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
              EVENT TIMELINE
            </Typography>
            <Typography variant="h2" sx={{ mt: 1 }}>
              Schedule
            </Typography>
          </motion.div>
        </Box>

        <Box sx={{ position: "relative" }}>
          {/* Vertical Line */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: { xs: "20px", md: "50%" },
              width: "2px",
              bgcolor: "primary.main",
              transform: { md: "translateX(-50%)" },
              opacity: 0.3,
            }}
          />

          {scheduleData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    alignItems: "center",
                    mb: 4,
                    position: "relative",
                  }}
                >
                  {/* Timeline Dot */}
                  <Box
                    sx={{
                      position: "absolute",
                      left: { xs: "20px", md: "50%" },
                      transform: "translateX(-50%)",
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      bgcolor:
                        item.type === "break"
                          ? "secondary.main"
                          : "primary.main",
                      zIndex: 2,
                      boxShadow: `0 0 0 4px ${theme.palette.background.paper}`,
                    }}
                  />

                  {/* Desktop Left Side */}
                  <Box
                    sx={{
                      width: { xs: "100%", md: "50%" },
                      pr: { xs: 0, md: 6 },
                      pl: { xs: "50px", md: 0 },
                      textAlign: { xs: "left", md: "right" },
                      display: { xs: "none", md: "block" },
                      order: { xs: 2, md: 1 },
                    }}
                  >
                    {isEven && (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          bgcolor:
                            theme.palette.mode === "dark"
                              ? "rgba(255,255,255,0.03)"
                              : "rgba(0,0,0,0.02)",
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 3,
                        }}
                      >
                        <Typography
                          variant="h6"
                          color="primary.main"
                          sx={{ fontWeight: 700, mb: 1 }}
                        >
                          {item.time}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{ mb: item.speaker ? 1 : 0 }}
                        >
                          {item.title}
                        </Typography>
                        {item.speaker && (
                          <Typography variant="body2" color="text.secondary">
                            By {item.speaker}
                          </Typography>
                        )}
                      </Paper>
                    )}
                  </Box>

                  {/* Desktop Right Side */}
                  <Box
                    sx={{
                      width: { xs: "100%", md: "50%" },
                      pl: { xs: "50px", md: 6 },
                      pr: { xs: 0, md: 0 },
                      textAlign: "left",
                      display: { xs: "none", md: "block" },
                      order: { xs: 2, md: 2 },
                    }}
                  >
                    {!isEven && (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 3,
                          bgcolor:
                            theme.palette.mode === "dark"
                              ? "rgba(255,255,255,0.03)"
                              : "rgba(0,0,0,0.02)",
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: 3,
                        }}
                      >
                        <Typography
                          variant="h6"
                          color="primary.main"
                          sx={{ fontWeight: 700, mb: 1 }}
                        >
                          {item.time}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{ mb: item.speaker ? 1 : 0 }}
                        >
                          {item.title}
                        </Typography>
                        {item.speaker && (
                          <Typography variant="body2" color="text.secondary">
                            By {item.speaker}
                          </Typography>
                        )}
                      </Paper>
                    )}
                  </Box>

                  {/* Mobile View rendering both odds and evens on the right side */}
                  <Box
                    sx={{
                      width: "100%",
                      pl: "50px",
                      textAlign: "left",
                      display: { xs: "block", md: "none" },
                      order: 2,
                      mt: { xs: item.time === "09:00 AM" ? 0 : 0 }, // remove top margin difference
                    }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        bgcolor:
                          theme.palette.mode === "dark"
                            ? "rgba(255,255,255,0.03)"
                            : "rgba(0,0,0,0.02)",
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: 3,
                      }}
                    >
                      <Typography
                        variant="h6"
                        color="primary.main"
                        sx={{ fontWeight: 700, mb: 1 }}
                      >
                        {item.time}
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{ mb: item.speaker ? 1 : 0 }}
                      >
                        {item.title}
                      </Typography>
                      {item.speaker && (
                        <Typography variant="body2" color="text.secondary">
                          By {item.speaker}
                        </Typography>
                      )}
                    </Paper>
                  </Box>
                </Box>
              </motion.div>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default Schedule;
