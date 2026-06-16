import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useTheme,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";
import { Link } from "react-scroll";

const navItems = [
  { name: "About", to: "about" },
  { name: "Speakers", to: "speakers" },
  { name: "Schedule", to: "schedule" },
  { name: "Contact", to: "contact" },
];

const Navbar = ({ colorMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", p: 2 }}>
      <Typography
        variant="h6"
        sx={{ my: 2, fontWeight: "bold", color: "primary.main" }}
      >
        ACM TechTalk
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.name} disablePadding>
            <Link
              to={item.to}
              smooth={true}
              duration={500}
              style={{ width: "100%" }}
            >
              <ListItemButton sx={{ textAlign: "center" }}>
                <ListItemText primary={item.name} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        component="nav"
        position="fixed"
        elevation={scrolled ? 4 : 0}
         sx={{
      color: "text.primary",
      background: scrolled
        ? theme.palette.mode === "dark"
          ? "rgba(11, 17, 32, 0.9)"
          : "rgba(255, 255, 255, 0.9)"
        : "transparent",
      backdropFilter: scrolled ? "blur(10px)" : "none",
      transition: "all 0.3s ease-in-out",
      borderBottom: scrolled
        ? `1px solid ${theme.palette.divider}`
        : "none",
    }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Typography
                variant="h5"
                component="div"
                sx={{
                  fontWeight: 800,
                  color: scrolled ? "text.primary" : "inherit",
                  letterSpacing: "-0.5px",
                }}
              >
                ACM
                <Typography
                  component="span"
                  variant="h5"
                  sx={{ color: "primary.main", fontWeight: 800 }}
                >
                  TechTalk
                </Typography>
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 1,
              }}
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                >
                  <Button
                    sx={{
                      color: scrolled ? "text.primary" : "inherit",
                      "&:hover": {
                        color: "primary.main",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    {item.name}
                  </Button>
                </Link>
              ))}
              <IconButton
                sx={{ ml: 1, color: scrolled ? "text.primary" : "inherit" }}
                onClick={colorMode.toggleColorMode}
              >
                {theme.palette.mode === "dark" ? (
                  <Brightness7 />
                ) : (
                  <Brightness4 />
                )}
              </IconButton>
              <Button
                variant="contained"
                color="primary"
                sx={{ ml: 2, borderRadius: "50px", px: 3 }}
              >
                Register Now
              </Button>
            </Box>

            <Box
              sx={{ display: { xs: "flex", md: "none" }, alignItems: "center" }}
            >
              <IconButton
                sx={{ mr: 1, color: scrolled ? "text.primary" : "inherit" }}
                onClick={colorMode.toggleColorMode}
              >
                {theme.palette.mode === "dark" ? (
                  <Brightness7 />
                ) : (
                  <Brightness4 />
                )}
              </IconButton>
              <IconButton
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ color: scrolled ? "text.primary" : "inherit" }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="nav">
        <Drawer
          variant="temporary"
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
          }}
        >
          {drawer}
        </Drawer>
      </Box>
    </>
  );
};

export default Navbar;
