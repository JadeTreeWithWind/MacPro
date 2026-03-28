import MacbookModel14 from "../models/Macbook-14";
import MacbookModel16 from "../models/Macbook-16";
import { useRef } from "react";
import { PresentationControls } from "@react-three/drei";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const ANIMATION_DURATION = 1;
const OFFSET_DISTANCE = 5;
const SCALE_LARGE_DESKTOP = 0.08;
const SCALE_LARGE_MOBILE = 0.05;

const PRESENTATION_CONTROLS_CONFIG = {
  snap: true,
  speed: 0.8,
  zoom: 1,
  polar: [-Math.PI / 2, Math.PI / 2],
  azimuth: [-Infinity, Infinity],
  config: { mass: 1, tension: 10, friction: 10 },
};

const fadeMeshes = (group, opacity) => {
  if (!group) return;

  group.traverse((child) => {
    if (child.isMesh) {
      child.material.transparent = true;
      gsap.to(child.material, { opacity, duration: ANIMATION_DURATION });
    }
  });
};

const moveGroup = (group, x) => {
  if (!group) return;

  gsap.to(group.position, { x, duration: ANIMATION_DURATION });
};

const ModelSwitcher = ({ scale, isMobile }) => {
  const smallMacbookRef = useRef();
  const largeMacbookRef = useRef();

  const showLargeMacbook =
    scale === SCALE_LARGE_DESKTOP || scale === SCALE_LARGE_MOBILE;

  useGSAP(() => {
    moveGroup(smallMacbookRef.current, showLargeMacbook ? -OFFSET_DISTANCE : 0);
    moveGroup(largeMacbookRef.current, showLargeMacbook ? 0 : OFFSET_DISTANCE);

    fadeMeshes(smallMacbookRef.current, showLargeMacbook ? 0 : 1);
    fadeMeshes(largeMacbookRef.current, showLargeMacbook ? 1 : 0);
  }, [scale]);

  return (
    <>
      <PresentationControls {...PRESENTATION_CONTROLS_CONFIG}>
        <group ref={largeMacbookRef}>
          <MacbookModel16 scale={isMobile ? 0.05 : 0.08} />
        </group>
      </PresentationControls>

      <PresentationControls {...PRESENTATION_CONTROLS_CONFIG}>
        <group ref={smallMacbookRef}>
          <MacbookModel14 scale={isMobile ? 0.03 : 0.06} />
        </group>
      </PresentationControls>
    </>
  );
};

export default ModelSwitcher;
