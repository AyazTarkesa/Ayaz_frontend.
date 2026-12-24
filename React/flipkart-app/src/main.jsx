import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
//import App from "./App"

import AddressApp from "./AddressApp";
import './App.css'
// call virtual DOM

createRoot(document.getElementById("demo")).render(
<StrictMode>
    
<AddressApp />
</StrictMode>
)