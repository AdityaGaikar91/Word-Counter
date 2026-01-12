
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WordCounter from './components/WordCounter';
import NotFound from './components/NotFound';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WordCounter />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
