import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Skyscraper from "./components/SkyScrapper";
import Door from "./components/Doors";
import Windows from "./components/Windows";

function App() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Canvas shadows camera={{ position: [0, 15, 25], fov: 50 }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 20, 10]} intensity={1} castShadow />

        <Skyscraper />

        <OrbitControls />
      </Canvas>
    </div>
  );
}

export default App;
