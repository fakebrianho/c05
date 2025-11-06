//IMPORT THREE.JS SO WE CAN ACCESS IT
import * as THREE from 'three'

//THIS FUNCTION JUST IS A DEFAULT FUNCTION THAT WE MADE TO CREATE AND RETURN A SIMPLE CUBE MESH
export const addDefaultMeshes = () => {
	const geometry = 	const geometry = new THREE.TorusKnotGeometry(0.5, 0.1, 256, 64)

	const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
	const mesh = new THREE.Mesh(geometry, material)
	return mesh
}
