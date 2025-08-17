import React, { useEffect, useState, useRef } from "react";
import {
  Modal,
  Box,
  Typography,
  IconButton,
  TextField,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AceEditor from "react-ace";

// Import Ace theme + mode
import "ace-builds/src-noconflict/theme-monokai";
import "ace-builds/src-noconflict/mode-text";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "80%",
  height: "80%",
  bgcolor: "#1e1e1e",
  color: "#fff",
  borderRadius: 2,
  boxShadow: 24,
  display: "flex",
  flexDirection: "column",
  p: 2,
};

function RunningScriptModal({ openScriptModal, setOpenScriptModal, script }) {
  const [logs, setLogs] = useState("");
  const [userInput, setUserInput] = useState("");
  const [isPrompt, setIsPrompting] = useState(false);
  const [ws, setWs] = useState(null);
  const editorRef = useRef(null);

  useEffect(() => {
    if (!script || !openScriptModal || !script?.execId) return;

    const socket = new WebSocket(`ws://localhost:8000/ws/${script.execId}`);

    socket.onopen = () => {
      console.log("WebSocket connected");
    };

    socket.onmessage = (event) => {
      // Append backend logs
      console.log(event);
      const data = JSON.parse(event.data);

      if (data.type === "exit") {
        setLogs((prev) => prev + data.code + "\n");
      } else if (data.type === "prompt") {
        setIsPrompting(true);
        setLogs((prev) => prev + data.text + "\n");
      } else {
        setLogs((prev) => prev + data.text + "\n");
      }
    };

    socket.onclose = () => {
      console.log("WebSocket disconnected");
    };

    setWs(socket);
    return () => socket.close();
  }, [openScriptModal, script?.execId]);

  const handleSendInput = () => {
    if (!userInput.trim()) return;
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: "input",
          value: userInput,
        })
      ); // send user input to backend
    }
    setLogs((prev) => prev + userInput + "\n"); // also show in logs
    setUserInput(""); // clear input box
    setIsPrompting(false);
  };

  const handleModalClose = () => {
    setOpenScriptModal(false);
    setLogs("");
  };

  return (
    <Modal open={openScriptModal} onClose={handleModalClose}>
      <Box sx={modalStyle}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6">{script?.scriptName}</Typography>
          <IconButton onClick={handleModalClose} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Ace Editor for logs */}
        <Box sx={{ flexGrow: 1, mb: 2 }}>
          <AceEditor
            mode="text"
            theme="monokai"
            name="console-editor"
            value={logs}
            width="100%"
            height="100%"
            fontSize={14}
            readOnly={true} // logs are read-only
            editorProps={{ $blockScrolling: true }}
            setOptions={{
              useWorker: false,
              showLineNumbers: false,
              highlightActiveLine: false,
              showGutter: false,
              tabSize: 2,
            }}
            ref={editorRef}
          />
        </Box>

        {/* Input box for user responses */}
        <Box sx={{ display: "flex", gap: 1 }}>
          <TextField
            variant="outlined"
            fullWidth
            size="small"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSendInput();
              }
            }}
            sx={{
              bgcolor: "#fff",
              borderRadius: 1,
            }}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleSendInput}
            disabled={!isPrompt}
          >
            Send
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}

export default RunningScriptModal;
