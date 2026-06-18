import React from "react";
import { useGLTF } from "@react-three/drei";

const Character = ({ position, modelPath, scale = 1 }) => {
  const { scene } = useGLTF(modelPath);

  return <primitive object={scene} position={position} scale={scale} />;
};

export default Character;
