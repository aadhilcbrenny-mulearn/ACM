import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  Stack,
  useTheme,
} from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowForward, Close, Pause, PlayArrow } from "@mui/icons-material";

const EVENT_TIME = new Date("2026-06-24T09:30:00+05:30").getTime();

const countdownContainerVariants = {
  hidden: { opacity: 0, y: -24, height: 0 },
  visible: {
    opacity: 1,
    y: 0,
    height: "auto",
    transition: {
      duration: 0.55,
      ease: "easeOut",
      staggerChildren: 0.08,
      delayChildren: 0.12,
    },
  },
  exit: {
    opacity: 0,
    y: -32,
    height: 0,
    transition: { duration: 0.35, ease: "easeInOut" },
  },
};

const countdownItemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const getCountdown = () => {
  const remaining = Math.max(EVENT_TIME - Date.now(), 0);
  const totalSeconds = Math.floor(remaining / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isOver: remaining === 0,
  };
};

const Hero = () => {
  const theme = useTheme();
  const [countdown, setCountdown] = useState(getCountdown);
  const [isCountdownPaused, setIsCountdownPaused] = useState(false);
  const [showCountdown, setShowCountdown] = useState(true);

  useEffect(() => {
    if (isCountdownPaused || !showCountdown || countdown.isOver) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      const nextCountdown = getCountdown();
      setCountdown(nextCountdown);

      if (nextCountdown.isOver) {
        clearInterval(intervalId);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [countdown.isOver, isCountdownPaused, showCountdown]);

  const toggleCountdownPause = () => {
    if (isCountdownPaused) {
      setCountdown(getCountdown());
    }

    setIsCountdownPaused((paused) => !paused);
  };

  return (
    <Box
      id="home"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        pt: 10,
        backgroundColor: theme.palette.background.default,
      }}
    >
      {/* Background Decoration */}
      

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <AnimatePresence>
          {showCountdown && (
            <motion.div
              variants={countdownContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ overflow: "hidden" }}
            >
              <Stack
                direction="row"
                spacing={{ xs: 1.5, sm: 3 }}
                sx={{
                  justifyContent:"center",
                  mb: 4,
                  flexWrap: "wrap",
                  rowGap: 6,
                  mx: "auto",
                  px: 5,
                  mt: 5,
                  position: "relative",
                  width: "fit-content",
                  maxWidth: "100%",
                  "& .countdown-action": {
                    opacity: 0,
                    pointerEvents: "none",
                    transition: "opacity 0.2s ease",
                  },
                  "&:hover .countdown-action, &:focus-within .countdown-action": {
                    opacity: 1,
                    pointerEvents: "auto",
                  },
                }}
              >
                <IconButton
                  className="countdown-action"
                  aria-label={
                    isCountdownPaused ? "Resume countdown" : "Pause countdown"
                  }
                  size="small"
                  onClick={toggleCountdownPause}
                  sx={{
                    position: "absolute",
                    left: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "text.primary",
                  }}
                >
                  {isCountdownPaused ? <PlayArrow /> : <Pause />}
                </IconButton>
                <IconButton
                  aria-label="Close countdown"
                  size="small"
                  onClick={() => setShowCountdown(false)}
                  sx={{
                    position: "absolute",
                    right: 0,
                    top: 0,
                    color: "text.secondary",
                  }}
                >
                  <Close fontSize="small" />
                </IconButton>
                {[
                  ["Days", countdown.days],
                  ["Hours", countdown.hours],
                  ["Minutes", countdown.minutes],
                  ["Seconds", countdown.seconds],
                ].map(([label, value]) => (
                  <Box
                    key={label}
                    component={motion.div}
                    variants={countdownItemVariants}
                    sx={{ minWidth: 72 }}
                  >
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      color="text.primary"
                      sx={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {String(value).padStart(2, "0")}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </motion.div>
          )}
        </AnimatePresence>
        <Stack spacing={4} sx={{alignItems :"center", textAlign :"center"}} >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="overline"
              sx={{
                fontSize: 26,
                fontWeight: 600,
                letterSpacing: 2,
                color: "primary.main",
                mb: 2,
                display: "block",
              }}
            >
              ACM AJCE PRESENTS :
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: "3.5rem", md: "5.5rem" },
                lineHeight: 1.1,
                background:
                  theme.palette.mode === "dark"
                    ? "linear-gradient(to right, #fff, #a5b4fc)"
                    : "linear-gradient(to right, #0f172a, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TechTalk 2026
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Typography
              variant="h5"
              color="text.secondary"
              sx={{ maxWidth: 600, mx: "auto", mt: 2, mb: 4 }}
            >
              The flagship technical event bringing together innovators,
              creators, and future tech leaders. Join us for a day of inspiring
              talks and networking.
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  borderRadius: "50px",
                  px: 4,
                  py: 1.5,
                  fontSize: "1.1rem",
                  boxShadow: `0 8px 16px -4px ${theme.palette.primary.main}66`,
                }}
              >
                Register Now
              </Button>
              <Link to="about" smooth={true} duration={500} offset={-70}>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    borderRadius: "50px",
                    px: 4,
                    py: 1.5,
                    fontSize: "1.1rem",
                    borderWidth: "2px",
                    "&:hover": { borderWidth: "2px" },
                  }}
                >
                  Learn More
                </Button>
              </Link>
            </Stack>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            style={{ marginTop: "4rem" }}
          >
           
            <Stack
              direction="row"
              spacing={{ xs: 2, md: 6 }}
              sx={{justifyContent:"center", mb: 5}}
              
            >
              <Box>
                <Typography variant="h4" fontWeight="bold" color="text.primary">
                  Date, Time and Venue :
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" fontWeight="bold" color="text.primary">
                  9
                  <motion.span
                    animate={{ opacity: [1, 0.15, 1] }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    :
                  </motion.span>
                  30 AM
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Jun 24, 2026
                </Typography>
              </Box>
              <Box sx={{ width: "1px", bgcolor: "divider" }} />
              <Box>
                <Typography variant="h4" fontWeight="bold" color="text.primary">
                  AJCE
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Main Auditorium
                </Typography>
              </Box>
            </Stack>
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
};

export default Hero;
