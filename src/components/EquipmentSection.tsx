/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as THREE from "three";
import { gsap } from "gsap";
import { Shield, Sparkles, Sliders, Eye, HelpCircle } from "lucide-react";

// Equipment Data Catalog
const EQUIPMENT_LIST = [
  {
    id: "camera",
    title: "Hasselblad H6D-100c",
    category: "Medium Format Platform",
    resolution: "100 Megapixel Custom CMOS",
    colorDepth: "16-bit High Fidelity Color Range",
    contribution: "Delivers unmatched micro-contrast, ultra-soft skin tones, and immense crop flexibility for fine-art exhibition prints.",
    specs: ["100MP Sensor Profile", "15 stops Dynamic Range", "True Focus II Auto-alignment", "Hand-finished in Gothenburg"]
  },
  {
    id: "lens",
    title: "Leica Noctilux-M 50mm f/0.95",
    category: "Signature Prime Optics",
    resolution: "Ultra-fast Low-light Gathering",
    colorDepth: "Spherical Aberration Corrected Elite Rare Glass",
    contribution: "Draws an ethereal, cinematic dream-like background bokeh while maintaining razor-sharp eyelashes focus in ambient candlelight.",
    specs: ["Max Aperture f/0.95", "9 Glass Elements in 5 Groups", "Floating Element System", "Hand-calibrated in Wetzlar"]
  },
  {
    id: "lighting",
    title: "Profoto Pro-11 Generators",
    category: "Boutique Studio Flash Pool",
    resolution: "True-to-life 5600K Color Consistency",
    colorDepth: "1/80,000s Freeze Motion Duration",
    contribution: "Fires rapid-burst high-key sculpting grids to isolate modern athletes or luxury jewelry outlines without any chromatic variations.",
    specs: ["2400Ws Peak Capacity", "0.01 - 0.7s Recycler speed", "Integrated AirX Connectivity", "Made in Stockholm, Sweden"]
  }
];

export default function EquipmentSection() {
  const [activeId, setActiveId] = useState("camera");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // Three.js instances refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const requestRef = useRef<number | null>(null);

  // References for procedural models so GSAP can animate them on tab changes
  const cameraMeshRef = useRef<THREE.Group | null>(null);
  const lensMeshRef = useRef<THREE.Group | null>(null);
  const lightMeshRef = useRef<THREE.Group | null>(null);

  const selectedItem = EQUIPMENT_LIST.find((item) => item.id === activeId) || EQUIPMENT_LIST[0];

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // 1. Initialize Scene, Camera, and WebGL Renderer
    const width = containerRef.current.clientWidth || 400;
    const height = containerRef.current.clientHeight || 400;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.08);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 5.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    rendererRef.current = renderer;

    // 2. Parent Group to coordinate transitions
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    // 3. Build Procedural Luxury Photography Equipment Meshes
    
    // --- CAMERA ASSEMBLY (HASSELBLAD STYLE) ---
    const cameraGroup = new THREE.Group();
    
    // Main box body
    const bodyGeo = new THREE.BoxGeometry(1.6, 1.2, 1.2);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.35,
      metalness: 0.8
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    cameraGroup.add(body);

    // Golden frame rim detail
    const plateGeo = new THREE.BoxGeometry(1.65, 1.25, 0.05);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.2,
      metalness: 0.95
    });
    const goldPlate = new THREE.Mesh(plateGeo, goldMat);
    goldPlate.position.set(0, 0, 0.1);
    cameraGroup.add(goldPlate);

    // Front digital lens mount collar
    const collarGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 32);
    collarGeo.rotateX(Math.PI / 2);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.1,
      metalness: 0.9
    });
    const collar = new THREE.Mesh(collarGeo, collarMat);
    collar.position.set(0, 0, 0.6 + 0.1);
    cameraGroup.add(collar);

    // Lens barrel
    const barrelGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.8, 32);
    barrelGeo.rotateX(Math.PI / 2);
    const barrelMat = new THREE.MeshStandardMaterial({
      color: 0x1c1c1c,
      roughness: 0.5,
      metalness: 0.6
    });
    const barrel = new THREE.Mesh(barrelGeo, barrelMat);
    barrel.position.set(0, 0, 1.1);
    cameraGroup.add(barrel);

    // Glass element front reflections
    const lensGlassGeo = new THREE.SphereGeometry(0.45, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    lensGlassGeo.rotateX(Math.PI / 2);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x164e63,
      transparent: true,
      opacity: 0.6,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      thickness: 0.5
    });
    const glass = new THREE.Mesh(lensGlassGeo, glassMat);
    glass.position.set(0, 0, 1.5);
    cameraGroup.add(glass);

    cameraGroup.position.set(0, 0, 0);
    modelGroup.add(cameraGroup);
    cameraMeshRef.current = cameraGroup;


    // --- LENS ASSEMBLY (LEICA PRIDE) ---
    const lensGroup = new THREE.Group();

    // Cylindrical chassis
    const baseChassisGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.4, 32);
    baseChassisGeo.rotateX(Math.PI / 2);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xd1d5db,
      metalness: 0.9,
      roughness: 0.1
    });
    const baseChassis = new THREE.Mesh(baseChassisGeo, chromeMat);
    baseChassis.position.set(0, 0, -0.6);
    lensGroup.add(baseChassis);

    // Lens focusing ribs
    const bodyCylGeo = new THREE.CylinderGeometry(0.6, 0.6, 1.6, 32);
    bodyCylGeo.rotateX(Math.PI / 2);
    const bodyCyl = new THREE.Mesh(bodyCylGeo, barrelMat);
    bodyCyl.position.set(0, 0, 0.2);
    lensGroup.add(bodyCyl);

    // Beautiful gold engraved measurements ring
    const ringGeo = new THREE.CylinderGeometry(0.61, 0.61, 0.15, 32);
    ringGeo.rotateX(Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, goldMat);
    ring.position.set(0, 0, 0.5);
    lensGroup.add(ring);

    // Front high reflection lens aperture glass
    const frontHoodGeo = new THREE.CylinderGeometry(0.55, 0.5, 0.3, 32);
    frontHoodGeo.rotateX(Math.PI / 2);
    const frontHood = new THREE.Mesh(frontHoodGeo, bodyMat);
    frontHood.position.set(0, 0, 1.15);
    lensGroup.add(frontHood);

    const mainGlassGeo = new THREE.SphereGeometry(0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    mainGlassGeo.rotateX(Math.PI / 2);
    const glassMatLux = new THREE.MeshPhysicalMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0.7,
      roughness: 0.02,
      transmission: 0.95,
      thickness: 0.8
    });
    const mainGlassFocus = new THREE.Mesh(mainGlassGeo, glassMatLux);
    mainGlassFocus.position.set(0, 0, 1.22);
    lensGroup.add(mainGlassFocus);

    lensGroup.position.set(0, 0, 0);
    // Hide initially until activeId transitions
    lensGroup.visible = false;
    modelGroup.add(lensGroup);
    lensMeshRef.current = lensGroup;


    // --- STUDIO SOFTBOX LIGHT ASSEMBLY ---
    const lightingGroup = new THREE.Group();

    // Cylinder stand
    const standGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.2, 12);
    const stand = new THREE.Mesh(standGeo, bodyMat);
    stand.position.set(0, -0.6, 0);
    lightingGroup.add(stand);

    // Swivel mount bracket
    const swivelGeo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    const swivel = new THREE.Mesh(swivelGeo, chromeMat);
    swivel.position.set(0, 0.5, 0);
    lightingGroup.add(swivel);

    // Deep luxury golden reflector dish back
    const reflectorGeo = new THREE.CylinderGeometry(0.8, 0.25, 0.9, 32, 1, true);
    reflectorGeo.rotateX(Math.PI / 2);
    const reflectorMat = new THREE.MeshStandardMaterial({
      color: 0x181818,
      roughness: 0.4
    });
    const reflector = new THREE.Mesh(reflectorGeo, reflectorMat);
    reflector.position.set(0, 0.7, 0.45);
    lightingGroup.add(reflector);

    // Golden lining reflecting grids inside front
    const goldGridGeo = new THREE.CylinderGeometry(0.79, 0.26, 0.85, 32, 1, true);
    goldGridGeo.rotateX(Math.PI / 2);
    const goldGridInside = new THREE.Mesh(goldGridGeo, goldMat);
    goldGridInside.position.set(0, 0.7, 0.47);
    lightingGroup.add(goldGridInside);

    // Glowing front white capsule diffuser
    const diffuserGeo = new THREE.CylinderGeometry(0.75, 0.75, 0.05, 32);
    diffuserGeo.rotateX(Math.PI / 2);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xffffff
    });
    const diffuser = new THREE.Mesh(diffuserGeo, glowMat);
    diffuser.position.set(0, 0.7, 0.9);
    lightingGroup.add(diffuser);

    lightingGroup.position.set(0, 0, 0);
    lightingGroup.visible = false;
    modelGroup.add(lightingGroup);
    lightMeshRef.current = lightingGroup;


    // 4. Studio Ambience Lighting (Warm, High-Contrast Grids)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const goldKeyLight = new THREE.DirectionalLight(0xd4af37, 2.5);
    goldKeyLight.position.set(5, 5, 2.5);
    scene.add(goldKeyLight);

    const rimColorLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimColorLight.position.set(-5, 2, -2.5);
    scene.add(rimColorLight);

    const fillWarmLight = new THREE.PointLight(0xffedd5, 1.0, 10);
    fillWarmLight.position.set(0, -1, 3);
    scene.add(fillWarmLight);


    // 5. Parallax Orbit & Smooth Render Loop
    let currentRotationX = 0;
    let currentRotationY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      targetRotationY = x * 0.8;
      targetRotationX = y * 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Continuous ambient rotation
      currentRotationX += (targetRotationX - currentRotationX) * 0.1;
      currentRotationY += (targetRotationY - currentRotationY) * 0.1;

      if (modelGroup) {
        modelGroup.rotation.y = currentRotationY + time * 0.12;
        modelGroup.rotation.x = currentRotationX;
      }

      renderer.render(scene, camera);
      requestRef.current = requestAnimationFrame(animate);
    };

    animate();


    // 6. Responsive Resize logic
    const handleResize = () => {
      if (!canvasRef.current || !containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(containerRef.current);


    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
      renderer.dispose();
    };
  }, []);

  // 7. GSAP Trigger for hardware component switching
  useEffect(() => {
    // Hide all models first, then make selected visible and animate with GSAP
    if (cameraMeshRef.current) cameraMeshRef.current.visible = false;
    if (lensMeshRef.current) lensMeshRef.current.visible = false;
    if (lightMeshRef.current) lightMeshRef.current.visible = false;

    let targetGroup: THREE.Group | null = null;
    if (activeId === "camera") targetGroup = cameraMeshRef.current;
    if (activeId === "lens") targetGroup = lensMeshRef.current;
    if (activeId === "lighting") targetGroup = lightMeshRef.current;

    if (targetGroup) {
      targetGroup.visible = true;
      // Warm spawn scale transition using GSAP
      targetGroup.scale.set(0.4, 0.4, 0.4);
      targetGroup.rotation.set(0.2, -0.4, 0);

      gsap.to(targetGroup.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.2,
        ease: "power2.out"
      });

      gsap.to(targetGroup.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.2,
        ease: "power2.out"
      });
    }
  }, [activeId]);

  return (
    <section
      id="equipment-section"
      className="relative bg-[#0E0E0E] py-24 md:py-32 px-6 md:px-12 border-b border-[#D4AF37]/20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#D4AF37]/20 pb-16 mb-16 items-end text-left">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-[0.35em] text-[#D4AF37] block">
              LUXURY HARDWARE PROFILE
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif leading-[1.1] text-white">
              No Compromises: <br />
              <span className="italic text-[#D4AF37]">The Master Equipment</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs sm:text-sm text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light">
              We leverage hand-calibrated prime optics and 150MP digital platforms. Hover above the viewport to tilt the 3D studio rig in real-time.
            </p>
          </div>
        </div>

        {/* 3D Viewer split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Interactive Three.js Canvas */}
          <div className="lg:col-span-7 bg-[#090909] border border-[#D4AF37]/25 relative h-[450px] flex items-center justify-center overflow-hidden">
            
            {/* Focal Crosshairs aesthetic details */}
            <div className="absolute inset-4 z-5 pointer-events-none opacity-20 border border-white/5" />
            <div className="absolute top-8 left-8 text-[9px] font-mono text-[#D4AF37]">
              LENS RECON 3D_MODEL // ONLINE
            </div>
            <div className="absolute top-8 right-8 text-[9px] font-mono text-white/50">
              f/1.2 APERTURE SIMULATION
            </div>
            
            {/* Three.js Canvas Container */}
            <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing">
              <canvas ref={canvasRef} className="w-full h-full block" />
            </div>

            {/* Slider Switch Tab Options list stacked overlay */}
            <div className="absolute bottom-6 inset-x-6 z-10 flex gap-2 justify-center">
              {EQUIPMENT_LIST.map((eq) => (
                <button
                  key={eq.id}
                  onClick={() => setActiveId(eq.id)}
                  className={`px-4 sm:px-6 py-2.5 text-[10px] font-mono uppercase tracking-[2px] border transition-colors cursor-pointer ${
                    activeId === eq.id
                      ? "bg-[#D4AF37] text-black border-[#D4AF37] font-bold"
                      : "bg-black/80 border-white/10 text-white hover:border-[#D4AF37]"
                  }`}
                >
                  {eq.id} View
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Specification & Impact Content Column */}
          <div className="lg:col-span-5 p-4 flex flex-col justify-between text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div>
                  <span className="text-[#D4AF37] text-[10px] font-mono uppercase tracking-[4px] block mb-1">
                    {selectedItem.category}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif text-white tracking-wide">
                    {selectedItem.title}
                  </h3>
                </div>

                <div className="space-y-2 border-l border-[#D4AF37] pl-4">
                  <p className="text-xs text-[#BDBDBD] font-mono">OPTICS BENCHMARK:</p>
                  <p className="text-sm text-white font-medium">{selectedItem.resolution}</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/5">
                  <p className="text-[10px] text-white/50 font-mono tracking-widest uppercase">
                    IMPACT ON EXCELLENT OUTPUT
                  </p>
                  <p className="text-xs text-[#BDBDBD] font-sans leading-relaxed tracking-wide font-light">
                    {selectedItem.contribution}
                  </p>
                </div>

                {/* Bullets mapping info details */}
                <div className="pt-6">
                  <span className="text-[10px] font-mono text-white/40 tracking-wider block mb-3 uppercase">
                    TECHNICAL PARAMETRICS
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedItem.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-[#BDBDBD]">
                        <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full shrink-0" />
                        <span className="font-light">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Quick calibration notes */}
            <div className="mt-10 border border-white/5 bg-[#090909] p-4 flex items-center gap-3">
              <Sliders className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <p className="text-[10px] font-sans text-white/60 leading-normal">
                Every camera lens and studio lighting flash is real-time calibrated using dual vectors spectrometer readings to maintain identical 5600K kelvins skin tones.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
