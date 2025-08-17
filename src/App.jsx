import "./App.css";

import axios from "axios";
import { Button } from "@mui/material";
import { useRecoilState } from "recoil";
import FileUpload from "./components/FileUpload";
import { selectedFilesState } from "./atoms/SelectedFiles";
import { allScriptsState } from "./atoms/AllScripts";
import { useEffect } from "react";
import ScriptsDashboard from "./components/ScriptsDashboard";

function App() {
  const [selectedFiles, setSelectedFiles] = useRecoilState(selectedFilesState);
  const [allScripts, setAllScripts] = useRecoilState(allScriptsState);

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/v1/scripts")
      .then((response) => {
        setAllScripts(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const handleUploadClick = async () => {
    const formData = new FormData();
    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });

    await axios
      .post("http://localhost:5001/api/v1/file/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((response) => {
        console.log(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div className="App">
      <ScriptsDashboard allScripts={allScripts} />
      <h1>File Upload</h1>
      <FileUpload />
      <Button variant="contained" color="primary" onClick={handleUploadClick}>
        Upload
      </Button>
    </div>
  );
}

export default App;
