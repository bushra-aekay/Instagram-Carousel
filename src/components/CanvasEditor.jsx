import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Stage, Layer, Text } from 'react-konva';
import { SlideElement, StickerComp } from './SlideElement';
import TextEditorModal from './TextEditorModal';
import ImageEditorModal from './ImageEditorModal';
import DownloadButton from './DownloadButton';

export default function CanvasEditor(){
  let slides = 5;
  const CANVAS_WIDTH = slides*1080;
  const CANVAS_HEIGHT = 1358;
  const [scale, setScale] = useState(1);
  //main img
  const [images, setImages] = useState(Array(slides).fill(null).map(() => ({ src: null }) )); //makes an array of that length and .fill(null) means each slot starts emptu
  const [activeImage, setActiveImage] = useState(null);
  const slideWidth = CANVAS_WIDTH/slides;
  //sticker imgs
  const [stickers, setStickers] = useState([
  { src: null, x: 930, y: 150},
  { src: null, x: 2000, y: 800},
  { src: null, x: 3100, y: 180},
  { src: null, x: 4200, y: 900}
  ]);
  const [activeSticker, setActiveSticker] = useState(null);
  //texts:
  const [texts, setTexts] = useState([
  {
    id: 1,
    text: "Text 1",
    x: slideWidth * 0.9, // left side, first image
    y: CANVAS_HEIGHT * 0.8, // lower half
    fontSize: 80,
    fill: "#17030B",
  },
  {
    id: 2,
    text: "Text 2",
    x: slideWidth * 1.4 + slideWidth / 2, // center panel (2nd image)
    y: CANVAS_HEIGHT * 0.15, // near top edge
    fontSize: 80,
    fill: "#17030B",
  },
  {
    id: 3,
    text: "Text 3",
    x: slideWidth * 2.4 + slideWidth / 2, // center panel again
    y: CANVAS_HEIGHT * 0.75, // near bottom
    fontSize: 80,
    fill: "#17030B",
  },
  {
    id: 4,
    text: "Text 4",
    x: slideWidth * 3.4 + slideWidth / 2, // fourth panel center
    y: CANVAS_HEIGHT * 0.3, // middle vertically
    fontSize: 80,
    fill: "#17030B",
  },
]);
const [selectedText, setSelectedText] = useState(null);
const [isTextModalOpen, setIsTextModalOpen] = useState(false);
// const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const stageRef = useRef(null);

  //hook for konva lib to warn browsers w ad blockers
  useEffect(() => {
  if (navigator.brave) {
    alert("Brave browser’s Shield may block some features. Please disable it for best results!");
  }
}, []);

//text fns
const handleTextClick = (id) => {
  const selected = texts.find((t) => t.id === id);
  setSelectedText(selected);
  setIsTextModalOpen(true);
  console.log(selectedText, isTextModalOpen);
};

const handleTextDrag = (e, id) => {
  const updated = texts.map((t) =>
    t.id === id ? { ...t, x: e.target.x(), y: e.target.y() } : t
  );
  setTexts(updated);
  console.log(selectedText, isTextModalOpen, texts);
};

const handleSaveText = (updatedText) => {
  const updated = texts.map((t) =>
    t.id === updatedText.id ? updatedText : t
  );
  setTexts(updated);
};


//stickerfns
// Sticker click 
const handleStickerClick = useCallback((index) => {
    setActiveSticker(index);
    document.getElementById('stickerUpload').click();
    console.log(stickers)
}, [setActiveSticker]); 

const handleStickerUpload = useCallback((event) => {
    const file = event.target.files[0];
    if (!file || !file.type.startsWith('image/'))  {
      alert("error in file handling")
      return;
    }

    const url = URL.createObjectURL(file);
    setStickers(prevStickers => {
      const updatedStickers = [...prevStickers]; // copy of the array
      if (typeof activeSticker === 'number' && activeSticker >= 0 && activeSticker < updatedStickers.length) {
          updatedStickers[activeSticker] = { 
              ...updatedStickers[activeSticker], // Keep existing x, y values
              src: url 
          };
        }
        
        return updatedStickers;
    });

    // Console logs are still stale here due to useCallback, but the update is correct.
    console.log("Stickers (stale in useCallback):", stickers); 

}, [activeSticker, setStickers]);  // click to upload fn
  //input file change
 const handleImageClick = useCallback((index) => {
  setActiveImage(index);
  // setIsEditModalOpen(true);
  document.getElementById('imageUploadInput').click();
  console.log("in imgclick",images)
 }, [setActiveImage] )

  const handleFileChange = useCallback((event) => {
    const file = event.target.files[0];
    if(!file || !file.type.startsWith('image/')) {
      alert("error in file handling")
      return;
    }
    const url = URL.createObjectURL(file);
    setImages(prevImages => {
            const updatedImages = [...prevImages];
            // activeImage is guaranteed to be up-to-date here
            if (typeof activeImage === 'number') {
                 updatedImages[activeImage] = { src: url };
            }
            return updatedImages;
        });
    console.log(images)
  }, [activeImage, setImages])

//   const handleApplyEdit = useCallback((editedSrc) => {
//   setImages((prevImages) => {
//     const updated = [...prevImages];
//     if (typeof activeImage === "number") {
//       updated[activeImage] = { src: editedSrc };
//     }
//     return updated;
//   });
//   setIsEditModalOpen(false);
// }, [activeImage]);

    //scaling the stage to fit our screen properly.
  useEffect(()=>{
    const resizeCanvas = () => {
      const containerWidth = window.innerWidth - 40;
      const containerHeight = window.innerHeight - 40;
      const scaleX = containerWidth/CANVAS_WIDTH;
      const scaleY = containerHeight/CANVAS_HEIGHT;
      setScale(Math.min(scaleX, scaleY));
    };
    window.addEventListener('resize', resizeCanvas)
    resizeCanvas();
    return()=> window.removeEventListener('resize', resizeCanvas);
  }, [CANVAS_WIDTH, CANVAS_HEIGHT])

  //creating a fn for rectange or image render
  

  return(
    <div className='w-screen h-screen flex items-center justify-center border-4 border-amber-300 p-4'>
      <div className='border-2 border-amber-950'  style={{transform: `scale(${scale})`, transformOrigin: 'center center', }} >
      <input
      type='file'
      accept='image/*'
      id='imageUploadInput'
      onChange={handleFileChange}
      style={{ display: 'none'}}
      />
      <input
      type="file"
      id="stickerUpload"
      accept="image/*"
      style={{ display: 'none' }}
      onChange={handleStickerUpload}
     />
      <Stage width={CANVAS_WIDTH} height={CANVAS_HEIGHT} ref={stageRef} onClick={e => {if (!e.target || !e.target.attrs) return; console.log("Click registered on:", e.target.name()); }}>
        <Layer>
          {images.map((slideData, index) => (
            <SlideElement
              key={index}
              slideData={slideData}
              slideWidth={slideWidth}
              index={index}
              CANVAS_HEIGHT={CANVAS_HEIGHT}
              handleImageClick={handleImageClick}
            />
          ))}
         </Layer>
         <Layer> 
          {stickers.map((sticker, index) => (
          <StickerComp
            key={index}
            sticker={sticker}
            index={index}
            onClick={handleStickerClick}
            onDragEnd={(i, newX, newY) => {
              const updated = [...stickers];
              updated[i] = { ...updated[i], x: newX, y: newY };
              setStickers(updated);
            }}
          />
        ))}
        </Layer>
        <Layer>
        {texts.map((txt) => (
          <Text
            key={txt.id}
            text={txt.text}
            x={txt.x}
            y={txt.y}
            fontSize={txt.fontSize}
            fill={txt.fill}
            draggable
            onClick={() => handleTextClick(txt.id)}
            onDragEnd={(e) => handleTextDrag(e, txt.id)}
          />
        ))}
        
      </Layer>
      </Stage>
      <DownloadButton stageRef={stageRef} totalSlides={slides} />
      {isTextModalOpen && (
        <TextEditorModal
          textData={selectedText}
          onClose={() => setIsTextModalOpen(false)}
          onSave={handleSaveText}
        />
      )}
      {/* {isEditModalOpen && (
      <ImageEditorModal
        imageSrc={images[activeImage]?.src}
        onClose={() => setIsEditModalOpen(false)}
        onApply={handleApplyEdit}
      />
    )} */}
      </div>
    </div>
  )
}

// import { useEffect, useRef, useState } from "react"

// export default function Canvas({slides=5}){
//   const canvasRef = useRef(null);
//   const [scale,setScale] = useState(1);
//   const CANVAS_WIDTH = slides*1080;
//   const CANVAS_HEIGHT = 1358;

//   useEffect(()=>{
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d'); //canvas aint a layout element, it’s a pixel-based drawing surface. returns the 2D rendering context, which is basically an object that lets you draw pixels, shapes, text, images, etc., directly on the canvas. 
//     canvas.width = CANVAS_WIDTH;
//     canvas.height= CANVAS_HEIGHT;
//     ctx.fillStyle = 'f3f3f3';
//     ctx.fillRect(0,0,CANVAS_WIDTH, CANVAS_HEIGHT)
//   },[CANVAS_WIDTH, CANVAS_WIDTH])

//   useEffect(()=>{
//     const resizeCanvas = () => {
//       const containerWidth = window.innerWidth - 40;
//       const containerHeight = window.innerHeight - 40;
//       const scaleX = containerWidth/CANVAS_WIDTH;
//       const scaleY = containerHeight/CANVAS_HEIGHT;
//       setScale(Math.min(scaleX, scaleY));
//     };
//     window.addEventListener('resize', resizeCanvas)
//     resizeCanvas();
//     return()=> window.removeEventListener('resize', resizeCanvas);
//   }, [CANVAS_WIDTH, CANVAS_HEIGHT])

//   return(
//   <div
//   style={{
//     width: '100vw',
//     height: '100vh',
//     padding: '20px',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f0f0f0',
//     overflow: 'hidden',
//     boxSizing: 'border-box'
//   }}
// >
//   <canvas
//     ref={canvasRef}
//     style={{
//       transform: `scale(${scale})`,
//       transformOrigin: 'top left',
//       border: '2px solid #ccc',
//       borderRadius: '8px',
//       backgroundColor: '#fff',
//       display: 'block',
//     }}
//   />
// </div>


//   )
// }

