import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "../utils/cropImage"; // helper we'll create

const ImageEditorModal = ({ imageSrc, onClose, onApply }) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((croppedArea, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleApply = useCallback(async () => {
    try {
      const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels, rotation);
      onApply(croppedImage);
      onClose();
    } catch (e) {
      console.error(e);
    }
  }, [imageSrc, croppedAreaPixels, rotation, onApply, onClose]);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-4 shadow-lg w-[90vw] max-w-lg">
        <h2 className="text-lg font-semibold mb-3">Edit Image</h2>

        <div className="relative w-full h-[300px] bg-gray-100 rounded-lg overflow-hidden">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={4 / 3} // adjust based on your stage proportions
            onCropChange={setCrop}
            onRotationChange={setRotation}
            onCropComplete={onCropComplete}
            onZoomChange={setZoom}
          />
        </div>

        <div className="mt-4 flex justify-between items-center">
          <label>
            Zoom
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(e.target.value)}
            />
          </label>
          <label>
            Rotate
            <input
              type="range"
              min={0}
              max={360}
              step={1}
              value={rotation}
              onChange={(e) => setRotation(e.target.value)}
            />
          </label>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button className="px-3 py-2 bg-gray-300 rounded" onClick={onClose}>
            Cancel
          </button>
          <button className="px-3 py-2 bg-blue-600 text-white rounded" onClick={handleApply}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageEditorModal;



// import { useState, useRef } from "react";
// import { Upload, X, CheckCircle } from 'lucide-react';

// export default function ImageUpload ({ onLoadSuccess }){
//   // const fileInputRef = useRef(null);
//   const [fileName, setFileName] = useState('') //stores the name of fole currently being processed for display.
//   const [status, setStatus] = useState('idle') 
//   // const handleClick = () => fileInputRef.current.click();
//   const handleFileChange = (event) =>{
//     const file = event.target.files[0]; //gets the file object, [0] as broeser organises file objects in a array like obj called FileList, accesible via the .files property
//     if (!file) return; //in case if user cancels the upload
//     //checking file type
//     if (!file.type.startsWith('image/')){
//       alert('please upload file in correcttt formatt');
//       setStatus('error');
//       setFileName('');
//       return;
//     }

//     setStatus('loading');
//     setFileName(file.name);

//     const reader = new FileReader() //creating an instance of the FileReader() obj as this is the only way JS can access contents of the file of user
//     //Event handler that runs onces file loads/zwhen FileReader jhas successfully finished reading the file.
//     reader.onload = (e) => {
//       const dataUrl = e.target.result;
//       onLoadSuccess(dataUrl, file.name); //Calls the function passed down from App.jsx, sending the Data URL UP.
//       setStatus('success');
//       //reset component to idle after short delay
//       setTimeout(() => setStatus('idle'), 2000);
//     };

//     reader.onerror = (e) => {
//       console.error('file read errr', e);
//       setStatus('error');
//       alert('error reading file. pls try agains');
//     }

//     reader.readAsDataURL(file); //like the start button, passing instruction to brower to start reading the file
//   }

//   //helper fn to display status
//   const getStatusIcon = () => {
//     switch(status){
//       case 'loading': 
//         return <Upload className="h-4 w-4 text-pink-500 animate-spin" />
//       case 'success':
//         return <CheckCircle className="h-4 w-4 text-green-500" />
//       case 'error':
//         return <X className="h-4 w-4 text-red-500"/>
//       default:
//         return <Upload className="h-4 w-4 text-gray-500"/>
//     }
//   }

//   return(
//     <div className="relative p-2 bg-white rounded-lg shadow-xl flex items-center space-x-3 transition duration-300 hover:shadow-2xl">
//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleFileChange}
//         className="absolute inset-0 opacity-0 cursor-pointer z-10"
//         disabled={status === 'loading'}
//       />
//       {getStatusIcon()}
//       <span className={`text-sm font-medium ${status === 'loading' ? "text-pink-500" : "text-gray-700"}`}>
//         {status === 'loading' ? `Loading${fileName}...` :
//         status === 'success' ? `Uploaded ${fileName}..`:
//         status === 'error' ? `Faileeedd`:
//         'Upload New image'
//         }
//       </span>
//       <div className="absolute bottom-0 left-0 h-0.5 bg-pink-300 transition-all duration-300" 
//         style={{width: status === 'loading' ? '100%' : '0%'}}>
//       </div>
//     </div>
//   )
// }