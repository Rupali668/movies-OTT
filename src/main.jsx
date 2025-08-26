import { createRoot } from "react-dom/client";
import App from './App';
import './component/index.css'; 
import 'bootstrap/dist/css/bootstrap.min.css'


//Get the root element
const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

//Render directly to index.html
root.render(<App/>);