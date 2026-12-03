import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from './routes/home';

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
]);