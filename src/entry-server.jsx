import {renderToString} from "react-dom/server";
import App from "./App.jsx";

/** Build-time render of the whole page, injected into dist/index.html by scripts/prerender.js. */
export const render = () => renderToString(<App />);
