import * as THREE from 'three'

export const addLight = () => {
	const light = new THREE.PointLight({ intensity: 1 })
	light.position.set(2, 2, 2)
	return light
}
