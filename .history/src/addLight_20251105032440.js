import * as THREE from 'three'

export const addLight = () => {
	const light = new THREE.DirectionalLight({ intensity: 1 })
	light.position.set(2, 2, 0)
	return light
}
