import React, { useState } from 'react';

function StyleEditor() {
const [text, setText] = useState('Пример текста');
const [textColor, setTextColor] = useState('#000000');
const [fontSize, setFontSize] = useState(16);
const [isBold, setIsBold] = useState(false);
const handleTextChange = (e) => setText(e.target.value);
  const handleColorChange = (e) => setTextColor(e.target.value);
  const handleFontSizeChange = (e) => setFontSize(parseInt(e.target.value));
  const handleBoldChange = (e) => setIsBold(e.target.checked);
const previewStyles={
    color: textColor,
fontSize: `${fontSize}px`,
fontWeight: isBold ? 'bold' : 'normal',
};
return(
   <div>
      <div className="controls" style={{ marginBottom: '20px' }}>
        <div>
          <label>Текст: </label>
          <input type="text" value={text} onChange={handleTextChange} />
        </div>
        <div>
          <label>Цвет текста: </label>
          <input type="color" value={textColor} onChange={handleColorChange} />
        </div>
        <div>
          <label>Размер шрифта: </label>
          <input
            type="range"
            min="12"
            max="48"
            step="1"
            value={fontSize}
            onChange={handleFontSizeChange}
          />
        </div>
        <div>
          <label>Жирный шрифт: </label>
          <input
            type="checkbox"
            checked={isBold}
            onChange={handleBoldChange}
          />
        </div>
      </div>
      <div className="preview" style={{ border: '1px solid #ccc', padding: '20px' }}>
        <div style={previewStyles}>{text}</div>
      </div>
    </div>
  );
};
export default StyleEditor;