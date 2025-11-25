// src/screens/Today.js
import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Snackbar,
  Alert,
  Box,
} from "@mui/material";

function Today() {
  const user = auth.currentUser;
  const [medicines, setMedicines] = useState([]);
  const [takenMedicines, setTakenMedicines] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const today = new Date();
  const todayDate = today.toISOString().split("T")[0]; // yyyy-mm-dd

  useEffect(() => {
    if (!user) return;

    async function loadMedicines() {
      const medsSnapshot = await getDocs(
        collection(db, "users", user.uid, "medicines")
      );
      const meds = medsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

      // Get only valid medicines (within course period)
      const activeMeds = meds.filter((med) => {
        const start = med.startDate;
        const end = med.endDate;
        return start && end && new Date(start) <= today && new Date(end) >= today;
      });

      setMedicines(activeMeds);
    }

    async function loadLogs() {
      const logsQuery = query(
        collection(db, "users", user.uid, "intakeLogs"),
        where("date", "==", todayDate)
      );
      const logsSnapshot = await getDocs(logsQuery);
      setTakenMedicines(logsSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    }

    loadMedicines();
    loadLogs();
  }, [user, todayDate]);

  async function toggleTaken(medicineId) {
    const takenEntry = takenMedicines.find((log) => log.medicineId === medicineId);

    try {
      if (takenEntry) {
        await deleteDoc(doc(db, "users", user.uid, "intakeLogs", takenEntry.id));
        setSnackbar({ open: true, message: "Marked as not taken 🚫", severity: "warning" });

        setTakenMedicines((prev) => prev.filter((log) => log.id !== takenEntry.id));
      } else {
        const newLog = {
          medicineId,
          status: "taken",
          date: todayDate,
          time: new Date().toLocaleTimeString(),
        };

        await addDoc(collection(db, "users", user.uid, "intakeLogs"), newLog);
        setSnackbar({ open: true, message: "Marked as taken ✔", severity: "success" });

        setTakenMedicines((prev) => [...prev, newLog]);
      }
    } catch (err) {
      setSnackbar({ open: true, message: "Error updating status", severity: "error" });
      console.error(err);
    }
  }

  function isTaken(medicineId) {
    return takenMedicines.some((log) => log.medicineId === medicineId);
  }

  return (
    <Box sx={{ width: "100%", maxWidth: 520, mx: "auto", mt: 4, pb: 4 }}>
      <Typography variant="h5" textAlign="center">
        Today’s Medicines
      </Typography>
      <Typography
        variant="caption"
        textAlign="center"
        display="block"
        color="text.secondary"
        sx={{ mb: 2 }}
      >
        {todayDate}
      </Typography>

      {medicines.length === 0 ? (
        <Typography textAlign="center" sx={{ mt: 3 }}>
          No medicines scheduled for today.
        </Typography>
      ) : (
        medicines.map((med) => (
          <Card key={med.id} sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6">{med.name}</Typography>
              <Typography variant="body2">Time: {med.time}</Typography>
              <Typography variant="body2">Meal: {med.mealRelation}</Typography>
              <Typography variant="body2">
                Course: {med.startDate} → {med.endDate}
              </Typography>

              <Chip
                label={isTaken(med.id) ? "✔ Taken" : "❌ Not Taken"}
                color={isTaken(med.id) ? "success" : "error"}
                sx={{ mt: 1 }}
              />

              <Button
                fullWidth
                variant="contained"
                color={isTaken(med.id) ? "warning" : "success"}
                onClick={() => toggleTaken(med.id)}
                sx={{ mt: 2 }}
              >
                {isTaken(med.id) ? "Undo ❌" : "Mark as Taken ✔"}
              </Button>
            </CardContent>
          </Card>
        ))
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Today;
