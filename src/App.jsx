import React from 'react';
// import ImageEditorModal from './components/ImageEditorModal';
import DownloadButton from './components/DownloadButton';
// import TextEditorModal from './components/TextEditorModal';
import CanvasEditor from './components/CanvasEditor';

export default function App(){
  return(
    <>
    <CanvasEditor />
    <DownloadButton />
    {/* <TextEditorModal /> */}
    {/* <ImageEditorModal /> */}
    </>
  )
}
// import { Stage, Layer, Rect, Text } from 'react-konva';

// export default function App() {
// const CANVAS_WIDTH = 1080;
// const CANVAS_HEIGHT = 1358;
// return (
//   <div className="h-screen w-screen bg-gray-50 flex items-center justify-center">
//     <Stage width={CANVAS_WIDTH} height={CANVAS_HEIGHT} className="border border-gray-300">
//       <Layer>
//         <Rect
//           x={50} y={50}
//           width={200} height={200}
//           fill="purple"
//           draggable
//         />
//         <Text
//           x={300} y={50}
//           text="Hello Konva"
//           fontSize={24}
//           fill="black"
//         />
//       </Layer>
//     </Stage>
//   </div>
// )

// }