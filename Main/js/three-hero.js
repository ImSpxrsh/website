// Three.js animated particles background for hero section (simple, modern, and visually clear)
import * as THREE from 'https://cdn.skypack.dev/three@0.152.2';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 400, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, 400);
renderer.setClearColor(0x000000, 0);

const container = document.getElementById('threejs-hero-bg');
container.innerHTML = '';
container.appendChild(renderer.domElement);

// Create a group of glowing particles
const particles = [];
const particleCount = 40;
for (let i = 0; i < particleCount; i++) {
  const geometry = new THREE.SphereGeometry(Math.random() * 0.7 + 0.3, 16, 16);
  const material = new THREE.MeshStandardMaterial({ color: 0xff534a, emissive: 0xff534a, emissiveIntensity: 0.7, roughness: 0.3, metalness: 0.8 });
  const particle = new THREE.Mesh(geometry, material);
  particle.position.x = (Math.random() - 0.5) * 30;
  particle.position.y = (Math.random() - 0.5) * 10;
  particle.position.z = (Math.random() - 0.5) * 20;
  scene.add(particle);
  particles.push(particle);
}

const light = new THREE.PointLight(0xffffff, 1, 100);
light.position.set(10, 10, 10);
scene.add(light);

camera.position.z = 20;

function animate() {
  requestAnimationFrame(animate);
  // Animate particles in a wave
  particles.forEach((p, i) => {
    p.position.y += Math.sin(Date.now() * 0.001 + i) * 0.01;
    p.position.x += Math.cos(Date.now() * 0.001 + i) * 0.005;
    p.rotation.x += 0.01;
    p.rotation.y += 0.01;
  });
  renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, 400);
  camera.aspect = window.innerWidth / 400;
  camera.updateProjectionMatrix();
});
