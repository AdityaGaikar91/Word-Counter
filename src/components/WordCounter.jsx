
import React, { useState } from 'react';

const WordCounter = () => {
    const [text, setText] = useState('');

    const handleTextChange = (e) => {
        setText(e.target.value);
    };

    const handleClear = () => {
        setText('');
    };

    const charCount = text.length;
    // Split by whitespace and filter out empty strings to count words correctly
    const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;

    return (
        <div className="container">
            <header className="header">
                <h1 className="title">Word Counter</h1>
                <p className="subtitle">Free online character and word count tool.</p>
            </header>
            <main className="main-content">
                <div className="textarea-container">
                    <textarea
                        className="text-input"
                        placeholder="Type or paste your text"
                        value={text}
                        onChange={handleTextChange}
                    />
                </div>
                <div className="controls">
                    <button className="clear-btn" onClick={handleClear}>Clear</button>
                </div>
                <div className="stats">
                    <div className="stat-box">
                        Character: {charCount}
                    </div>
                    <div className="stat-box">
                        Word: {wordCount}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default WordCounter;
