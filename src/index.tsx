import { Suspense } from "react";

import { createRoot } from "react-dom/client";
import "reflect-metadata";
import "semantic-ui-css/semantic.min.css";

// import { InjectInterceptor } from "./apis/interceptors";
import App from "./components/App";
import Spinner from "./components/common/spinner"
import "./styles.scss";

// InjectInterceptor();

const container = document.getElementById("root");
if (!container) {
    throw new Error("Failed to find the root element");
}

const root = createRoot(container);
root.render(
    <Suspense fallback={<Spinner color="#2185d0" size="75px" />}>
        <App />
    </Suspense>
);
