import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage } from '@react-three/drei'
import ModelViewer from './ModelViewer'

export default function ModelPage() {
  return (
    <div className="relative min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">

      {/* Top right box */}
      <div className="absolute top-7 right-4 bg-white p-6  rounded shadow w-[90%] md:w-[700px]">
        <h1 className="text-2xl font-semibold mb-2 md:mb-4">Certified Descaling Excellence</h1>
        <p className='text-lg text-[#666464] mb-2'>Backed by industry-approved certification ensuring safe and effective electro descaling for your systems.</p>
        <button className='px-3 py-1 text-xl bg-gradient-to-r from-cyan-400 to-blue-300 text-white rounded-xl'>See Proof of Quality</button>
      </div>

      {/* Bottom left box */}
      {/* <div className="absolute bottom-14 left-4 bg-white p-6 rounded shadow w-[90%] md:w-[500px] ">
        <h1 className="text-2xl font-semibold mb-2 md:mb-4">More Than a Product — It's a Promise to Nature</h1>
        <p className='text-lg text-[#666464] mb-2'>For every unit sold, we plant one tree. Join us in building a greener tomorrow, one system and one tree at a time.</p>
      </div> */}

      {/* Center 3D Canvas */}
      <div className="w-full max-w-lg h-[60vh] rounded  overflow-hidden">
        <Canvas camera={{ position: [0, 1, 3], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <Stage environment="city" intensity={0.6}>
            <ModelViewer />
          </Stage>

        </Canvas>
      </div>
      <div className='flex flex-col md:flex-row justify-between w-full'>
        <div className=" bg-white p-6 rounded shadow w-full md:w-[500px] mt-3 ">
          <h1 className="text-2xl font-semibold mb-2 md:mb-4">More Than a Product — It's a Promise to Nature</h1>
          <p className='text-lg text-[#666464] mb-2'>For every unit sold, we plant one tree. Join us in building a greener tomorrow, one system and one tree at a time.</p>
        </div>
         <div className=" bg-white p-6 rounded shadow w-full mt-5 md:w-[500px] md:mt-0">
        <h1 className="text-2xl font-semibold mb-2 md:mb-4  ">
          Smart, Sustainable, Reliable
        </h1>
        <p className="text-lg text-[#666464]">
          Designed to reduce operational costs while being 100% safe for the environment. A long-term solution to scaling.
        </p>
      </div>
      </div>
     
    </div>
  )
}
