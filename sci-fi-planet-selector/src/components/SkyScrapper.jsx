import React, { useState } from "react";
import { useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import metalTexture from "../assets/textures/metal.png";
import Door from "./Doors";
import Window from "./Windows";
import Character from "./Character";

const Skyscraper = () => {
  const texture = useLoader(TextureLoader, metalTexture);
  const [lightsOn, setLightsOn] = useState(false);

  return (
    <group>
      {/* Building Base */}
      <mesh position={[0, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[10, 20, 10]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 15, 0]} castShadow>
        <boxGeometry args={[10.2, 0.5, 10.2]} />
        <meshStandardMaterial color={"#222"} />
      </mesh>

      {/* Doors */}
      <Door position={[-5, -3, 5.05]} />
      <Door position={[5, -3, 5.05]} rightDoor />

      {/* Windows */}
      <Window position={[-3, 2, 5.1]} />
      <Window position={[3, 2, 5.1]} />
      <Window position={[-3, 6, 5.1]} />
      <Window position={[3, 6, 5.1]} />

      <Character
        position={[0, -5, 10]}
        modelPath="/character/model.glb"
        scale={1}
      />
      {/* <Character
        position={[-2, -3, 2]}
        modelPath="/models/human.glb"
        scale={1}
      /> */}
      <mesh
        position={[0, 5, 0]}
        scale={[10.2, 20.2, 10.2]}
        onClick={() => setLightsOn(!lightsOn)}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial
          color={lightsOn ? "yellow" : "black"}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
};

export default Skyscraper;

// import { useState } from "react";
// import { a, useSpring } from "@react-spring/three";

// function Door({ position }) {
//   const [open, setOpen] = useState(false);

//   const { positionX } = useSpring({
//     positionX: open ? 1.5 : 0, // Moves door when opened
//     config: { tension: 100, friction: 10 },
//   });

//   return (
//     <a.mesh
//       position-x={positionX}
//       position={position}
//       onClick={() => setOpen(!open)}
//     >
//       <boxGeometry args={[1, 2, 0.1]} />
//       <meshStandardMaterial color="red" />
//     </a.mesh>
//   );
// }

// export default Door;
