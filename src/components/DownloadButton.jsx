// DownloadButton.jsx
import React from "react";

export default function DownloadButton({ stageRef, totalSlides = 5 }) {
  const handleDownload = () => {
    if (!stageRef?.current) return alert("Stage not ready!");

    // 1️⃣ Export the entire canvas as a data URL
    const dataURL = stageRef.current.toDataURL({ pixelRatio: 2 });

    // 2️⃣ Create an Image element to work with
    const img = new Image();
    img.src = dataURL;

    img.onload = () => {
      const slideWidth = img.width / totalSlides;
      const slideHeight = img.height;

      // For each slide, draw a slice and download it
      for (let i = 0; i < totalSlides; i++) {
        // Create offscreen canvas for each slice
        const canvas = document.createElement("canvas");
        canvas.width = 1080;  // Instagram width
        canvas.height = 1350; // Instagram height
        const ctx = canvas.getContext("2d");

        // Draw slice from main image
        ctx.drawImage(
          img,
          i * slideWidth, 0, slideWidth, slideHeight, // Source slice
          0, 0, canvas.width, canvas.height // Destination canvas
        );

        // Create download link
        const link = document.createElement("a");
        link.download = `slide-${i + 1}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
      }
    };
  };

  return (
    <button
      onClick={handleDownload}
      className="bg-black text-white px-4 py-2 rounded-lg mt-4 hover:bg-gray-800 transition-all"
    >
      Download Slides
    </button>
  );
}
