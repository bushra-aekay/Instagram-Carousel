import React, { useState, useEffect } from 'react';

const TextEditorModal = ({ textData, onClose, onSave }) => {
  const [localData, setLocalData] = useState(textData);

  useEffect(() => {
    setLocalData(textData);
  }, [textData]);

  if (!localData) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalData({ ...localData, [name]: value });
  };

  const handleSave = () => {
    onSave(localData);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-4 rounded-xl shadow-lg w-80 space-y-3">
        <h2 className="text-lg font-semibold">Edit Text</h2>
        <input
          type="text"
          name="text"
          value={localData.text}
          onChange={handleChange}
          className="w-full border rounded p-2"
          placeholder="Enter text"
        />
        <input
          type="number"
          name="fontSize"
          value={localData.fontSize}
          onChange={handleChange}
          className="w-full border rounded p-2"
          placeholder="Font size"
        />
        <input
          type="color"
          name="fill"
          value={localData.fill}
          onChange={handleChange}
          className="w-full border rounded p-2"
        />
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 border rounded">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default TextEditorModal;
