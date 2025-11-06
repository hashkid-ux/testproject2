import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { ARButton, ARCanvas } from '@react-three/xr';
import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { PerspectiveCamera, OrbitControls } from '@react-three/drei';

const ArPreview = ({ modelUrl }) => {
  const modelRef = useRef();
  const { scene } = useGLTF(modelUrl);

  useEffect(() => {
    if (modelRef.current) {
      modelRef.current.add(scene);
    }
  }, [scene]);

  return (
    <div className="w-full h-full relative">
      <ARCanvas
        className="w-full h-full"
        shadowMap
        camera={{ position: [0, 1.5, 5] }}
        arjs={{
          sourceType: 'webcam',
          contextAttributes: { alpha: true },
        }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[1, 1, 1]} intensity={0.5} />
        <group ref={modelRef} position={[0, -1, 0]} scale={0.5} />
        <OrbitControls />
        <PerspectiveCamera makeDefault position={[0, 1.5, 5]} />
      </ARCanvas>
      <ARButton
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-600 transition-colors duration-300"
        onClick={() => {}}
        aria-label="Enter AR View"
      >
        Enter AR
      </ARButton>
    </div>
  );
};

ArPreview.propTypes = {
  modelUrl: PropTypes.string.isRequired,
};

export default ArPreview;