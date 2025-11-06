import * as THREE from 'three'

export const addPhongMesh = ({ xPos = 0, yPos = 0, zPos = 0 } = {}) => {
	const geometry = new THREE.TorusKnotGeometry(0.5, 0.1, 256, 64)
	const material = new THREE.MeshPhongMaterial({
		color: 0x3d9cff, // base color
		emissive: 0x050816, // subtle glow
		specular: 0xffffff, // bright highlights
		shininess: 120, // tight glossy highlight
		reflectivity: 1,
		flatShading: false,
	})
	const mesh = new THREE.Mesh(geometry, material)
	mesh.position.set(xPos, yPos, zPos)
	return mesh
}
