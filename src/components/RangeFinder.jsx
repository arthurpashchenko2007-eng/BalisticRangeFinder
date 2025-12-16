import { useState, useRef, useEffect, useMemo } from 'react'; 

const RangeFinder = () => {
  const [tankPos1, setTankPos1] = useState({ x: 0, y: 0 });
  const [tankPos2, setTankPos2] = useState({ x: 0, y: 0 });
  const [gridPos1, setGridPos1] = useState({ x: 0, y: 0 });
  const [gridPos2, setGridPos2] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState(null);
  const [gridDistance, setGridDistance] = useState(100);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [showAllyMarker, setShowAllyMarker] = useState(false);
  const [showEnemyMarker, setShowEnemyMarker] = useState(false);
  


  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const fileInputRef = useRef(null);
  const TARGET_SIZE = 800;


  const scaleFactor = useMemo(() => {
     if (gridPos1.x === 0 && gridPos1.y === 0 && gridPos2.x === 0 && gridPos2.y === 0) {
        return 1.0;
     }
     const dx = gridPos2.x - gridPos1.x;
     const dy = gridPos2.y - gridPos1.y;
     const pixelDistance = Math.sqrt(dx * dx + dy * dy);
     
     if (pixelDistance > 0 && gridDistance > 0) {
        return gridDistance / pixelDistance;
     }
     return 1.0;
  }, [gridPos1, gridPos2, gridDistance]);


  const distance = useMemo(() => {
    if (!isMapLoaded || (tankPos1.x === 0 && tankPos1.y === 0 && tankPos2.x === 0 && tankPos2.y === 0)) {
        return 0;
    }
    const dx = tankPos2.x - tankPos1.x;
    const dy = tankPos2.y - tankPos1.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    return pixelDistance * scaleFactor * 1.12; 
  }, [tankPos1, tankPos2, scaleFactor, isMapLoaded]);




  const resetMarkers = () => {
    setShowAllyMarker(false);
    setShowEnemyMarker(false);
    setTankPos1({ x: 0, y: 0 });
    setTankPos2({ x: 0, y: 0 });
    setGridPos1({ x: 0, y: 0 });
    setGridPos2({ x: 0, y: 0 });
  };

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

  const drawGridLine = (ctx) => {
    if (!ctx || !isMapLoaded || (gridPos1.x === 0 && gridPos1.y === 0 && gridPos2.x === 0 && gridPos2.y === 0)) return;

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
      redrawImage(imageRef.current, ctx);
      drawGridLine(ctx);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gridPos1, gridPos2, isMapLoaded]); 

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
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) drawCroppedImageToCanvas(file);
  };

  const handleFieldClick = (e) => {
    if (!mode || !isMapLoaded) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    switch (mode) {
      case 'startTank': setTankPos1({ x, y }); setShowAllyMarker(true); setMode(null); break;
      case 'endTank': setTankPos2({ x, y }); setShowEnemyMarker(true); setMode(null); break;
      case 'startGrid': setGridPos1({ x, y }); setMode(null); break;
      case 'endGrid': setGridPos2({ x, y }); setMode(null); break;
    }
  };

  const buttons = [
    { id: 'startGrid', label: 'defines start of solo grid', color: '#00ffaaff' },
    { id: 'endGrid', label: 'defines end of solo grid', color: '#ff4d00ff' },
    { id: 'startTank', label: 'your tank', color: '#86b6feff' },
    { id: 'endTank', label: "enemy's tank", color: '#ed6b6bff' }
  ];

  return (
    <div className="mapContainer">
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} />
      
      <div className="displayField" onClick={handleFieldClick}>
        <canvas ref={canvasRef} width={800} height={800} id="imageCanvas" />
        {showAllyMarker && <div id="onAllyMarker" style={{ display: 'block', left: tankPos1.x, top: tankPos1.y }} />}
        {showEnemyMarker && <div id="onEnemyMarker" style={{ display: 'block', left: tankPos2.x, top: tankPos2.y }} />}
      </div>

      <div className="controls">
        <label>Grid distance (m):</label>
        <input type="number" value={gridDistance} onChange={(e) => setGridDistance(parseFloat(e.target.value) || 100)} />
        {buttons.map(btn => (
          <button key={btn.id} onClick={() => setMode(btn.id)} style={{ background: mode === btn.id ? btn.color : '' }}>{btn.label}</button>
        ))}
        <p>Distance: <b>{distance.toFixed(1)}</b> m</p>
      </div>
    </div>
  );
};

export default RangeFinder;