import { useState, useEffect } from 'react';

const useScaleCalculation = (gridPos1, gridPos2, gridDistance) => {
  const [scaleFactor, setScaleFactor] = useState(1.0);

  useEffect(() => {
    if (gridPos1.x === 0 && gridPos1.y === 0 && gridPos2.x === 0 && gridPos2.y === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setScaleFactor(1.0);
      return;
    }

    const dx = gridPos2.x - gridPos1.x;
    const dy = gridPos2.y - gridPos1.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);

    if (pixelDistance > 0 && gridDistance > 0) {
      setScaleFactor(gridDistance / pixelDistance);
    } else {
      setScaleFactor(1.0);
    }
  }, [gridPos1, gridPos2, gridDistance]);

  return scaleFactor;
};

export default useScaleCalculation;

