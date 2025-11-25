// src/screens/Home.js
import React, { useState } from "react";
import {
  Typography,
  Button,
  TextField,
  Paper,
  MenuItem,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";
import { db, auth } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

import dayjs from "dayjs";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

function Home() {
  const [medicineName, setMedicineName] = useState("");
  const [doseTime, setDoseTime] = useState(null);
  const [mealRelation, setMealRelation] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [totalTablets, setTotalTablets] = useState("");
  const [tabletsPerDose, setTabletsPerDose] = useState("");

  const handleAddMedicine = async () => {
    if (
      !medicineName ||
      !doseTime ||
      !mealRelation ||
      !startDate ||
      !endDate ||
      !totalTablets ||
      !tabletsPerDose
    ) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await addDoc(collection(db, "users", auth.currentUser.uid, "medicines"), {
        name: medicineName,
        time: doseTime.format("HH:mm"),
        mealRelation,
        startDate: startDate.format("YYYY-MM-DD"),
        endDate: endDate.format("YYYY-MM-DD"),
        totalTablets: Number(totalTablets),
        tabletsRemaining: Number(totalTablets),
        tabletsPerDose: Number(tabletsPerDose),
        createdAt: Timestamp.now(),
      });

      alert("Medicine added successfully!");

      // Reset form
      setMedicineName("");
      setDoseTime(null);
      setMealRelation("");
      setStartDate(null);
      setEndDate(null);
      setTotalTablets("");
      setTabletsPerDose("");
    } catch (err) {
      console.error("Error: ", err.message);
      alert("Failed to add medicine.");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Paper
        elevation={10}
        sx={{
          maxWidth: 500,
          margin: "auto",
          padding: 4,
          borderRadius: 3,
          backdropFilter: "blur(8px)",
          background: "rgba(255, 255, 255, 0.20)",
        }}
      >
        <Typography align="center" variant="h5" fontWeight={600} sx={{ mb: 2 }}>
          Add Medicine
        </Typography>

        <TextField
          fullWidth
          label="Medicine Name"
          value={medicineName}
          onChange={(e) => setMedicineName(e.target.value)}
          sx={{ mb: 2 }}
        />

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <TimePicker
            label="Dose Time"
            value={doseTime}
            onChange={(newValue) => setDoseTime(newValue)}
            sx={{ width: "100%", mb: 2 }}
          />

          <TextField
            select
            fullWidth
            label="Meal Timing"
            value={mealRelation}
            onChange={(e) => setMealRelation(e.target.value)}
            sx={{ mb: 2 }}
          >
            <MenuItem value="Before Breakfast">Before Breakfast</MenuItem>
            <MenuItem value="After Breakfast">After Breakfast</MenuItem>
            <MenuItem value="Before Lunch">Before Lunch</MenuItem>
            <MenuItem value="After Lunch">After Lunch</MenuItem>
            <MenuItem value="Before Dinner">Before Dinner</MenuItem>
            <MenuItem value="After Dinner">After Dinner</MenuItem>
          </TextField>

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <DatePicker
              label="From"
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
            />
            <DatePicker
              label="To"
              value={endDate}
              onChange={(newValue) => setEndDate(newValue)}
            />
          </Box>
        </LocalizationProvider>

        <TextField
          fullWidth
          type="number"
          label="Total Tablets"
          value={totalTablets}
          onChange={(e) => setTotalTablets(e.target.value)}
          sx={{ mb: 2 }}
        />

        <TextField
          fullWidth
          type="number"
          label="Tablets Per Dose"
          value={tabletsPerDose}
          onChange={(e) => setTabletsPerDose(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button fullWidth variant="contained" sx={{ py: 1.3 }} onClick={handleAddMedicine}>
          Add Medicine
        </Button>
      </Paper>

      <Typography align="center" sx={{ mt: 2, opacity: 0.75, fontSize: "0.9rem" }}>
        More features coming: notifications, refill alerts, advanced reminders.
      </Typography>
    </motion.div>
  );
}

export default Home;
