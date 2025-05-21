import React from 'react'
import { useGLTF } from '@react-three/drei'

export default function ModelViewer(props) {
  // Load the model (path relative to public folder)
  const gltf = useGLTF('/models/EkotexMerch.glb')
  
  return <primitive object={gltf.scene} {...props} />
}
