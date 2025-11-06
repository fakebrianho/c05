import * as THREE from 'three'

export const addStandardMesh = () =>{
    const geometry = new THREE.BoxGeometry(1,1,1)
    const material = new THREE.MeshStandardMaterial({
        new THREE.MeshStandardMaterial({
  color: 0xb87333,        // rich bronze tone
  metalness: 1.0,         // full metal reflection
  roughness: 0.35,        // some surface blur
  emissive: 0x0a0a0a,     // faint internal warmth
  emissiveIntensity: 0.2,
  clearcoat: 1.0,         // glossy top coat
  clearcoatRoughness: 0.1,
});
    })
}