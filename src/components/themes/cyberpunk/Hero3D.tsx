import { useEffect, useRef } from "react";
import * as THREE from "three";

const Hero3D = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      100
    );
    camera.position.z = 6;
    camera.position.y = 0;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x06b6d4, 2);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.SpotLight(0xec4899, 3);
    rimLight.position.set(-5, 5, -5);
    scene.add(rimLight);

    // --- ROBOT HEAD CONSTRUCTION ---
    const robotGroup = new THREE.Group();

    // Head (Cube with chamfered look via scaling)
    const headGeometry = new THREE.BoxGeometry(1.5, 1.8, 1.5);
    const headMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.2,
      metalness: 0.9,
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    robotGroup.add(head);

    // Face Plate (Glowing)
    const faceGeometry = new THREE.PlaneGeometry(1.2, 0.8);
    const faceMaterial = new THREE.MeshBasicMaterial({
      color: 0x000000,
    });
    const face = new THREE.Mesh(faceGeometry, faceMaterial);
    face.position.z = 0.76; // Slightly in front of head
    face.position.y = 0.2;
    robotGroup.add(face);

    // Eyes (Glowing Bars)
    const eyeGeometry = new THREE.BoxGeometry(1, 0.1, 0.1);
    const eyeMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
    });
    const eyes = new THREE.Mesh(eyeGeometry, eyeMaterial);
    eyes.position.z = 0.77;
    eyes.position.y = 0.2;
    robotGroup.add(eyes);

    // Antenna (Cylinder)
    const antennaGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.8);
    const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0x888888 });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.y = 1.3;
    antenna.position.x = -0.6;
    robotGroup.add(antenna);

    // Antenna Tip (Glowing Sphere)
    const tipGeometry = new THREE.SphereGeometry(0.1);
    const tipMaterial = new THREE.MeshBasicMaterial({ color: 0xec4899 });
    const tip = new THREE.Mesh(tipGeometry, tipMaterial);
    tip.position.y = 1.7;
    tip.position.x = -0.6;
    robotGroup.add(tip);

    // Neck
    const neckGeometry = new THREE.CylinderGeometry(0.4, 0.6, 0.5);
    const neckMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const neck = new THREE.Mesh(neckGeometry, neckMaterial);
    neck.position.y = -1.1;
    robotGroup.add(neck);

    // Floating Rings (Holographic)
    const ringGeometry = new THREE.TorusGeometry(1.8, 0.02, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.3,
    });
    const ring1 = new THREE.Mesh(ringGeometry, ringMaterial);
    const ring2 = new THREE.Mesh(ringGeometry, ringMaterial);
    ring2.rotation.x = Math.PI / 2;
    robotGroup.add(ring1);
    robotGroup.add(ring2);

    scene.add(robotGroup);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      const rect = mountRef.current?.getBoundingClientRect();
      if (rect) {
        mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Idle Animation
      robotGroup.position.y = Math.sin(Date.now() * 0.001) * 0.1; // Float

      // Look at mouse (Smooth Lerp)
      const targetRotX = mouseY * 0.3;
      const targetRotY = mouseX * 0.3;

      robotGroup.rotation.x += (targetRotX - robotGroup.rotation.x) * 0.05;
      robotGroup.rotation.y += (targetRotY - robotGroup.rotation.y) * 0.05;

      // Rotate Rings
      ring1.rotation.z += 0.01;
      ring2.rotation.z -= 0.01;

      // Blink Effect
      if (Math.random() > 0.99) {
        eyes.visible = !eyes.visible;
        setTimeout(() => {
          eyes.visible = true;
        }, 100);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect =
        mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        mountRef.current.clientWidth,
        mountRef.current.clientHeight
      );
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      // Cleanup
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="h-[400px] w-full" />;
};

export default Hero3D;
