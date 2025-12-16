const ImageLoader = (canvasRef, imageRef, setIsMapLoaded, resetMarkers) => {
  
    const TARGET_SIZE = 800;

  const redrawImage = (img, ctx) => {
    if (!ctx || !img) return;

    const sourceWidth = img.naturalWidth;
    const sourceHeight = img.naturalHeight;
    let sX = 0, sY = 0, sW = sourceWidth, sH = sourceHeight;

    if (sourceWidth > sourceHeight) {
      sW = sourceHeight;
      sX = (sourceWidth - sW) / 2;
    } else if (sourceHeight > sourceWidth) {
      sH = sourceWidth;
      sY = (sourceHeight - sH) / 2;
    }

    ctx.clearRect(0, 0, TARGET_SIZE, TARGET_SIZE);
    ctx.drawImage(img, sX, sY, sW, sH, 0, 0, TARGET_SIZE, TARGET_SIZE);
  };

  const drawCroppedImageToCanvas = (file) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      imageRef.current = img;
      redrawImage(img, ctx);
      setIsMapLoaded(true);
      resetMarkers();
      URL.revokeObjectURL(img.src);
    };

    img.onerror = () => {
      console.error("Failed to load image");
      URL.revokeObjectURL(img.src);
    };
  };

  return { drawCroppedImageToCanvas, redrawImage };
};

export default ImageLoader;
