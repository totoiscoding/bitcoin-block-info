import React from "react";
import ReactDOM from "react-dom/client";
import BlockInfo from "./BlockInfo";
import "./index.css"


const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
    <React.StrictMode>
        <BlockInfo />
    </React.StrictMode>
);
