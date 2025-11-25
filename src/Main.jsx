import {App} from './App.jsx';
import './style.css';
import  ReactDom from 'react-dom/client'; 


ReactDom.createRoot(document.querySelector('#app')).render(
    <App />
)