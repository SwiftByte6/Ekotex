// import React from 'react'
// import { Canvas } from '@react-three/fiber'
// import { OrbitControls, Stage } from '@react-three/drei'
// import ModelViewer from './ModelViewer'
// import ResponsiveOrbitControls from './ResponsiveOrbitControls'


// export default function ModelPage() {
//   return (
//     <>
//       <div className="relative min-h-screen bg-gray-100 bg-[url('/NewImage/Pinterest.png')] bg-cover bg-center flex flex-col items-center justify-center p-8 overflow-hidden">


//         {/* Top box */}



//         <div className='flex flex-col md:flex-row justify-between w-full'>
//           <div className="  p-6 rounded  w-full  mt-3 ">
//             <h1 className="text-7xl font-semibold mb-10 md:mb-4 bg-gradient-to-r from-cyan-900 to-teal-700 bg-clip-text text-transparent">
//               Shaping the Future of Descaling
//             </h1>


//           </div>
//           <div className=" bg-white  p-6 rounded  w-full mt-5 md:w-[500px] md:mt-0">
//             <h1 className="text-2xl font-semibold mb-2 md:mb-4">Certified Descaling Excellence</h1>
//             <p className='text-lg text-[#666464] mb-2'>Backed by industry-approved certification ensuring safe and effective electro descaling for your systems.</p>
//             <button className='px-4 py-3 mt-7 text-xl cursor-pointer bg-gradient-to-r from-cyan-400 to-blue-300 text-white rounded-xl'>See Proof of Quality</button>
//           </div>
//         </div>


//         <div className="w-full max-w-lg h-[60vh] rounded-4xl overflow-hidden border-b-2  backdrop-blur-md bg-white/10 border border-white/20 shadow-lg">
//           <Canvas camera={{ position: [0, 1, 3], fov: 50 }}>
//             <ambientLight intensity={0.5} />
//             <directionalLight position={[5, 5, 5]} intensity={0.8} />
//             <OrbitControls />
//             <Stage environment="city" intensity={0.6}>
//               <ModelViewer />
//             </Stage>
//             <ResponsiveOrbitControls/>
//           </Canvas>
//         </div>


//         {/* bottom */}
//         <div className='flex flex-col md:flex-row justify-between w-full'>
//           <div className=" bg-white  p-6 rounded  w-full md:w-[500px] mt-3 ">
//             <h1 className="text-2xl font-semibold mb-2 md:mb-4">More Than a Product — It's a Promise to Nature</h1>
//             <p className='text-lg text-[#666464] mb-2'>For every unit sold, we plant one tree. Join us in building a greener tomorrow, one system and one tree at a time.</p>
//           </div>
//           <div className="bg-white  p-6 rounded  w-full mt-5 md:w-[500px] md:mt-0">
//             <h1 className="text-2xl font-semibold mb-2 md:mb-4  ">
//               Smart, Sustainable, Reliable
//             </h1>
//             <p className="text-lg text-[#666464]">
//               Designed to reduce operational costs while being 100% safe for the environment. A long-term solution to scaling.
//             </p>
//           </div>
//         </div>

//       </div>

//     </>
//   )
// }
