

const Marker = ({ x, y, color, visible }) => {
  if (!visible) return null;
  
  const borderColor = color === 'ally' ? 'border-green-500' : 'border-red-500';
  
  return (
    <div
      className={`absolute w-5 h-5 rounded-full border-[3px] ${borderColor} opacity-80`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div className="absolute w-[5px] h-[5px] bg-black rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
};

export default Marker;
