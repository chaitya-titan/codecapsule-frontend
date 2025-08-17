import React, { useState, useRef } from "react";
import {
  Box,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
  Paper,
} from "@mui/material";
import { useRecoilState } from "recoil";
import { selectedFilesState } from "../atoms/SelectedFiles";

export default function FileUpload() {
  const [selectedFiles, setSelectedFiles] = useRecoilState(selectedFilesState);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = (files) => {
    const fileArray = Array.from(files);
    setSelectedFiles(fileArray);
  };

  const handleFileChange = (e) => handleFiles(e.target.files);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  return (
    <Box sx={{ p: 2, width: 400 }}>
      {/* Hidden file input */}
      <input
        type="file"
        multiple
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* Drop Zone (no onClick now) */}
      <Paper
        elevation={isDragging ? 6 : 2}
        sx={{
          border: isDragging ? "2px dashed #1976d2" : "2px dashed #ccc",
          borderRadius: 2,
          p: 4,
          textAlign: "center",
          backgroundColor: isDragging ? "#e3f2fd" : "inherit",
        }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <Typography variant="body1" sx={{ mb: 2 }}>
          {isDragging ? "Drop your files here..." : "Drag & drop files here"}
        </Typography>
        <Button
          variant="contained"
          onClick={(e) => {
            e.stopPropagation(); // Prevent bubbling to Paper
            fileInputRef.current.click();
          }}
        >
          Select Files
        </Button>
      </Paper>

      {/* File List */}
      {selectedFiles.length > 0 && (
        <List sx={{ mt: 2 }}>
          {selectedFiles.map((file, idx) => (
            <ListItem key={idx} disableGutters>
              <ListItemText
                primary={file.name}
                secondary={`${Math.round(file.size / 1024)} KB`}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
}
