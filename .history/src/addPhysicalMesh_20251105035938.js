import * as THREE from 'three'

export const addPhysicalMesh = ({ xPos = 0, yPos = 0, zPos = 0 } = {}) => {
	const geometry = new THREE.TorusKnotGeometry(0.5, 0.1, 256, 64)
	const material = new THREE.MeshPhysicalMaterial({
		// Base appearance
		color: 0x66aaff, // tint inside the glass
		metalness: 0.0, // glass, not metal
		roughness: 0.05, // very smooth

		// Clearcoat "car paint"-style top layer
		clearcoat: 1.0,
		clearcoatRoughness: 0.06,

		// Actual transparency / refraction
		transmission: 1.0, // 1.0 = fully transmissive (thin glass)
		ior: 1.5, // index of refraction (glass-like)
		thickness: 1.0, // how “deep” the volume feels

		// Color & falloff through the volume
		attenuationColor: 0x88ddff,
		attenuationDistance: 2.5,

		// Velvet-y sheen at grazing angles
		sheen: 1.0,
		sheenColor: new THREE.Color(0xff66ff), // subtle magenta edge
		sheenRoughness: 0.6,

		// Iridescent rainbow edges
		iridescence: 1.0,
		iridescenceIOR: 1.3,
		iridescenceThicknessRange: [100, 400], // thin-film colors
	})
	const mesh = new THREE.Mesh(geometry, material)
	mesh.position.set(xPos, yPos, zPos)
	return mesh
}
