
import { Rect, Image } from 'react-konva';
import useImage from 'use-image'
import React from 'react';

export const SlideElement = React.memo(({slideData, index, slideWidth, CANVAS_HEIGHT, handleImageClick }) => {
    const [loadedImage, status] = useImage(slideData.src || "" );
    const xPos = index * slideWidth
    const isImageReady = slideData.src && status === 'loaded';
    return isImageReady? (
      <Image
            // key={`src${index}`}
            x={xPos}
            y={0}
            image={loadedImage}
            width={slideWidth}
            height={CANVAS_HEIGHT}
            draggable={false}
            onClick={()=> handleImageClick(index)}
          /> 
    ):(
          <Rect
            // key={`src${index}`}
            x={xPos}
            y={0}
            width={slideWidth}
            height={CANVAS_HEIGHT}
            stroke="#E21D6F"
            strokeWidth={6}
            draggable={false}
            fill=""
            onClick={()=> handleImageClick(index)}
          />
    )
  }
)

// StickerComp.jsx

export function StickerComp({ sticker, index, onClick, onDragEnd }) {
  // Destructure sticker properties (like src, x, y)
  const { src, x, y } = sticker;

  // useImage loads the actual image so Konva can display it
    const [loadedImage, status] = useImage(src || "" );
    const isImageReady = src && status === 'loaded';
  // We’ll use fixed width/height for now
  const STICKER_SIZE = 300;

  return (
    <>
      {isImageReady ? (
        <Image
          image={loadedImage} // actual HTMLImageElement
          x={x}
          y={y}
          width={STICKER_SIZE}
          height={STICKER_SIZE}
          draggable
          onDragEnd={(e) => onDragEnd(index, e.target.x(), e.target.y())}
          onClick={() => onClick(index)} // for replacement
        />
      ) : (
        <Rect
          x={x}
          y={y}
          width={STICKER_SIZE}
          height={STICKER_SIZE}
          stroke="pink"
          strokeWidth={6}
          cornerRadius={10}
          onDragEnd={(e) => onDragEnd(index, e.target.x(), e.target.y())}
          onClick={() => onClick(index)}
        />
      )}
    </>
  );
}

