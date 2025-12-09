
  return(
    <div 
            style={{
                width: '100vw',
                height: '100vh',
                padding: '20px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'pink',
                overflow: 'hidden',
                boxSizing: 'border-box',
                position: 'relative' // Needed for absolute positioning of overlays
            }}
        >
    <div className="flex flex-col items-center justify-center h-screen bg-pink-100 p-4 font-inter">
        
        {/* --- Controls Area --- */}
        <div className="mb-4 flex space-x-4">
            
            {/* RENDER: We include the component and pass the handler */}
            <ImageUpload 
                onLoadSuccess={handleImageUploadSuccess} // Passes the function down
            />

            {/* Display the number of assets stored in state */}
            <div className="px-4 py-2 text-sm bg-white rounded-lg shadow-md flex items-center">
                Uploaded Assets Ready: <span className="font-bold ml-1 text-pink-600">{uploadedAssets.length}</span>
            </div>
        </div>
  <div
  style={{
    width: '100vw',
    height: '100vh',
    padding: '20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'pink',
    overflow: 'hidden',
    boxSizing: 'border-box'
  }}
>
  <canvas
    ref={canvasRef}
    // slides={5}
    // template={template}
    style={{
      transform: `scale(${scale})`,
      transformOrigin: 'center center',
      border: '2px solid #ccc',
      borderRadius: '8px',
      backgroundColor: '#fff',
      display: 'block',
      width: CANVAS_WIDTH + 'px', 
      height: CANVAS_HEIGHT + 'px',
    }}
  />

  {/* --- IMAGE PLACEHOLDER OVERLAYS --- */}
                {/* 3. Render a placeholder component for every image layer */}
                {imageLayers.map(layer => (
                    <ImagePlaceholder 
                        key={layer.id} 
                        layer={layer} 
                        onReplace={handleReplaceLayer} // Pass the state updater
                    />
                ))}
</div>
</div>
</div>


  )