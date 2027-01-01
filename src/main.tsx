import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import {App} from './site';
import './site.css';

createRoot(document.getElementById('root')!).render(<BrowserRouter><App/></BrowserRouter>);
