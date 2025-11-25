// src/screens/Login.js
import React, { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import {
  TextField,
  Button,
  Typography,
  Link,
  Divider,
  Box,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { motion } from "framer-motion";

function Login({ onLoginSuccess, switchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLoginSuccess();
    } catch {
      setError("Incorrect email or password.");
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    try {
      await signInWithPopup(auth, provider);
      onLoginSuccess();
    } catch {
      setError("Google login failed.");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Box textAlign="center" sx={{ mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Welcome Back
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Sign in to manage your medicines
        </Typography>
      </Box>

      <form onSubmit={handleLogin}>
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          margin="normal"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <Typography color="error" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}

        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mt: 2, py: 1.3, borderRadius: "12px", fontWeight: 600 }}
        >
          LOGIN
        </Button>
      </form>

      <Divider sx={{ my: 2 }}>OR</Divider>

      <Button
        fullWidth
        variant="outlined"
        startIcon={<GoogleIcon />}
        onClick={handleGoogleLogin}
        sx={{ py: 1.2, borderRadius: "10px", fontWeight: 600 }}
      >
        SIGN IN WITH GOOGLE
      </Button>

      <Typography align="center" sx={{ mt: 2 }}>
        New here?{" "}
        <Link sx={{ cursor: "pointer", fontWeight: 600 }} onClick={switchToRegister}>
          Create Account
        </Link>
      </Typography>
    </motion.div>
  );
}

export default Login;
