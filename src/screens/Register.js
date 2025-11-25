// src/screens/Register.js
import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { TextField, Button, Typography, Link, Box } from "@mui/material";
import { motion } from "framer-motion";

function Register({ onRegisterSuccess, switchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      onRegisterSuccess();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Box textAlign="center" sx={{ mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Create Account
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Start tracking your medicines smartly
        </Typography>
      </Box>

      <form onSubmit={handleRegister}>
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
          REGISTER
        </Button>
      </form>

      <Typography align="center" sx={{ mt: 2 }}>
        Already have an account?{" "}
        <Link sx={{ cursor: "pointer", fontWeight: 600 }} onClick={switchToLogin}>
          Login
        </Link>
      </Typography>
    </motion.div>
  );
}

export default Register;
