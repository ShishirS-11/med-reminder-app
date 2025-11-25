// src/screens/Prescription.js
import React, { useState } from "react";
import { auth, db, storage } from "../firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";

import {
  Typography,
  Button,
  LinearProgress,
  Box,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import { motion } from "framer-motion";
import UploadFileIcon from "@mui/icons-material/UploadFile";

function Prescription() {
  const user = auth.currentUser;
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const handleUpload = async () => {
    if (!files.length || !user) return;
    setUploading(true);

    try {
      const uploadedURLs = [];
      for (const file of files) {
        const fileRef = ref(storage, `prescriptions/${user.uid}/${file.name}`);
        await uploadBytes(fileRef, file);
        const url = await getDownloadURL(fileRef);
        uploadedURLs.push(url);
      }

      await addDoc(collection(db, "users", user.uid, "prescriptions"), {
        files: uploadedURLs,
        uploadedAt: new Date(),
      });

      setUploadedFiles(uploadedURLs);
      alert("Files uploaded successfully!");
    } catch (error) {
      alert("Upload failed. Try again.");
      console.error(error);
    }

    setUploading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card
        sx={{
          maxWidth: 550,
          mx: "auto",
          p: 3,
          borderRadius: "20px",
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.25)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        }}
      >
        <CardContent>
          <Typography variant="h5" sx={{ textAlign: "center", fontWeight: 700 }}>
            Prescription Upload
          </Typography>

          <Typography
            variant="body2"
            sx={{ opacity: 0.7, mb: 2, textAlign: "center" }}
          >
            Upload multiple JPG, PNG, or PDF medical prescriptions.
          </Typography>

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              variant="contained"
              component="label"
              startIcon={<UploadFileIcon />}
              sx={{ borderRadius: "12px", py: 1.2 }}
            >
              Select Files
              <input
                type="file"
                accept="image/*,application/pdf"
                multiple
                hidden
                onChange={handleFileChange}
              />
            </Button>
          </Box>

          {files.length > 0 && (
            <Typography sx={{ mt: 1, textAlign: "center" }}>
              {files.length} file(s) selected
            </Typography>
          )}

          {uploading && <LinearProgress sx={{ mt: 2 }} />}

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 3, py: 1.3, borderRadius: "12px", fontWeight: 600 }}
            onClick={handleUpload}
            disabled={uploading || !files.length}
          >
            {uploading ? "Uploading..." : "Upload Files"}
          </Button>

          {uploadedFiles.length > 0 && (
            <>
              <Divider sx={{ my: 3 }} />
              <Typography variant="h6" sx={{ mb: 1 }}>
                Uploaded Files
              </Typography>
              <List>
                {uploadedFiles.map((url, index) => (
                  <ListItem
                    key={index}
                    component="a"
                    href={url}
                    target="_blank"
                    sx={{
                      background: "rgba(255,255,255,0.35)",
                      borderRadius: "8px",
                      mt: 1,
                      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                      "&:hover": {
                        background: "rgba(255,255,255,0.5)",
                      },
                    }}
                  >
                    <ListItemText
                      primary={
                        url.includes(".pdf")
                          ? "📄 Prescription File"
                          : "🖼 Image File"
                      }
                      secondary="Click to view"
                    />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default Prescription;
