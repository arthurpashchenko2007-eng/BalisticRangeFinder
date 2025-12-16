import { useEffect } from 'react';

const useGridDrawing = (canvasRef, imageRef, isMapLoaded, gridPos1, gridPos2) => {
  
    const drawGridLine = (ctx) => {
    if (!ctx || !isMapLoaded || (gridPos1.x === 0 && gridPos1.y === 0 && gridPos2.x === 0 && gridPos2.y === 0)) {
      return;
    }

    const endCapLength = 10;
    const dx = gridPos2.x - gridPos1.x;
    const dy = gridPos2.y - gridPos1.y;
    const angle = Math.atan2(dy, dx);
    const perpAngle = angle + Math.PI / 2;

    ctx.beginPath();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.moveTo(gridPos1.x, gridPos1.y);
    ctx.lineTo(gridPos2.x, gridPos2.y);
    ctx.stroke();

    const drawEndCap = (x, y) => {
      const capX1 = x + Math.cos(perpAngle) * endCapLength / 2;
      const capY1 = y + Math.sin(perpAngle) * endCapLength / 2;
      const capX2 = x - Math.cos(perpAngle) * endCapLength / 2;
      const capY2 = y - Math.sin(perpAngle) * endCapLength / 2;

      ctx.beginPath();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.moveTo(capX1, capY1);
      ctx.lineTo(capX2, capY2);
      ctx.stroke();
    };

    drawEndCap(gridPos1.x, gridPos1.y);
    drawEndCap(gridPos2.x, gridPos2.y);
  };

  useEffect(() => {
    if (imageRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      const img = imageRef.current;
      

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

      ctx.clearRect(0, 0, 800, 800);
      ctx.drawImage(img, sX, sY, sW, sH, 0, 0, 800, 800);
      drawGridLine(ctx);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gridPos1, gridPos2, isMapLoaded]);

  return { drawGridLine };
};

export default useGridDrawing;
