import * as THREE from 'three'

export const addPhongMesh = ({ xPos = 0, yPos = 0, zPos = 0 } = {}) => {
	const geometry = new THREE.BoxGeometry(1, 1, 1)
	const material = new THREE.MeshPhongMaterial({
		color: 0x000000, // base black so glow stands out
		emissive: 0x00ffff, // neon cyan glow
		emissiveIntensity: 2.5, // crank this up
		specular: 0xffffff,
		shininess: 150,
	})
	const mesh = new THREE.Mesh(geometry, material)
	mesh.position.set(xPos, yPos, zPos)
	return mesh
}
