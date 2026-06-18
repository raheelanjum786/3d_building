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
import React, { useState } from "react";
import { a, useSpring } from "@react-spring/three";

const Door = ({ position, rightDoor }) => {
  const [open, setOpen] = useState(false);

  // Animation for sliding the doors
  const { positionX } = useSpring({
    positionX: open ? (rightDoor ? 2 : -2) : 0, // Move left door left & right door right
    config: { tension: 120, friction: 14 },
  });

  return (
    <a.mesh
      position-x={positionX}
      position={position}
      onClick={() => setOpen(!open)}
      castShadow
    >
      <boxGeometry args={[2, 5, 0.2]} />
      <meshStandardMaterial color={"#444"} />
    </a.mesh>
  );
};

export default Door;
