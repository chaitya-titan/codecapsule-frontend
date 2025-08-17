import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionActions,
  Typography,
  Button,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import RunningScriptModal from "./RunningScriptModal";

function ScriptsDashboard({ allScripts }) {
  const [openScriptModal, setOpenScriptModal] = useState(false);
  const [currentScript, setCurrentScript] = useState(null);

  const handleRun = (script) => {
    console.log("Running script:", script);
    // Add your logic to run the script here
    setCurrentScript(script);
    setOpenScriptModal(true);
  };

  return (
    <div>
      {allScripts.map((script) => (
        <Accordion
          defaultExpanded
          sx={{
            background: "grey",
            width: "100%",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3-content"
            id="panel3-header"
          >
            <Typography component="span">{script.scriptName}</Typography>
          </AccordionSummary>
          <AccordionDetails>{script.scriptDesc}</AccordionDetails>
          <AccordionActions>
            <Button
              sx={{
                background: "green",
                color: "white",
              }}
              onClick={() => handleRun(script)}
            >
              Run
            </Button>
          </AccordionActions>
        </Accordion>
      ))}
      <RunningScriptModal
        openScriptModal={openScriptModal}
        setOpenScriptModal={setOpenScriptModal}
        script={currentScript}
      />
    </div>
  );
}

export default ScriptsDashboard;
