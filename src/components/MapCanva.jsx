import Marker from './Marker'

const MapCanvas = ({ canvasRef, tankPos1, tankPos2, showAllyMarker, showEnemyMarker, onFieldClick }) => {
  return (
    <div
      className="w-[800px] h-[800px] bg-[#bbbbb6] border-2 border-black relative cursor-crosshair flex justify-center items-center overflow-hidden mt-5"
      onClick={onFieldClick}
    >
      <canvas
        ref={canvasRef}
        width={800}
        height={800}
        className="block"
      />
      
      <Marker x={tankPos1?.x} y={tankPos1?.y} color="ally" visible={showAllyMarker} />
      <Marker x={tankPos2?.x} y={tankPos2?.y} color="enemy" visible={showEnemyMarker} />
    </div>
  );
};

export default MapCanvas;