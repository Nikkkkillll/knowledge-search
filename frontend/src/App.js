import React from "react";
import UploadForm from "./components/UploadForm";
import Search from "./components/Search";
import "./styles.css";

function App() {
  return (
    <div className="container">
      <h1>Internal Knowledge Search System</h1>
      <UploadForm />
      <Search />
    </div>
  );
}

export default App;
