import * as THREE from 'three'

export const addPhongMesh = () => {
	const geometry = new THREE.BoxGeometry(1, 1, 1)
	const material = new THREE.MeshPhongMaterial({
		color: 0x3d9cff, // base color
		emissive: 0x050816, // subtle glow
		specular: 0xffffff, // bright highlights
		shininess: 120, // tight glossy highlight
		reflectivity: 1,
		flatShading: false,
	})
}
