import { useEffect, useState,  } from 'react';

const useDistanceCalculation = (tankPos1, tankPos2, scaleFactor, isMapLoaded) => {
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!isMapLoaded || (tankPos1.x === 0 && tankPos1.y === 0 && tankPos2.x === 0 && tankPos2.y === 0)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDistance(0);
      return;
    }

    const dx = tankPos2.x - tankPos1.x;
    const dy = tankPos2.y - tankPos1.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    const meterDistance = pixelDistance * scaleFactor * 1.12;
    setDistance(meterDistance);
  }, [tankPos1, tankPos2, scaleFactor, isMapLoaded]);

  return distance;
};

export default useDistanceCalculation;