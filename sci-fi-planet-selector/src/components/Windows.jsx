import React, { useState } from "react";
import { a, useSpring } from "@react-spring/three";

const Window = ({ position }) => {
  const [lit, setLit] = useState(false);

  // Smooth color transition
  const { color } = useSpring({
    color: lit ? "yellow" : "black",
    config: { tension: 100, friction: 15 },
  });

  return (
    <a.mesh position={position} onClick={() => setLit(!lit)} castShadow>
      <boxGeometry args={[1.5, 1, 0.1]} />
      <a.meshStandardMaterial color={color} />
    </a.mesh>
  );
};

export default Window;

// import { useState } from "react";
// import { a, useSpring } from "@react-spring/three";

// function Windows({ position }) {
//   const [open, setOpen] = useState(false);

//   const { positionY } = useSpring({
//     positionY: open ? 1 : 0, // Moves window up/down
//     config: { tension: 100, friction: 10 },
//   });

//   return (
//     <a.mesh
//       position-y={positionY}
//       position={position}
//       onClick={() => setOpen(!open)}
//     >
//       <boxGeometry args={[1, 1, 0.1]} />
//       <meshStandardMaterial color="blue" />
//     </a.mesh>
//   );
// }

// export default Windows;
