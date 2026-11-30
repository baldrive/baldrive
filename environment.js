import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
export function createEnvironment(scene) {
  //Ground
  const ground = new THREE.mesh(
    new THREE.PlaneGeometry(500, 500),
    new THREE.MeshStandardMaterial({ color: 0x687b60})
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  scene.add(ground);

  //Roads
  function makeRoad(x, z, width, length, rotation = 0) {
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(width, length),
