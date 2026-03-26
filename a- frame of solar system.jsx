import { useState } from 'react'
import 'aframe'

function ARScene() {
  return (
    <a-scene
      embedded
      style={{ width: '100%', height: '80vh' }}
    >
      {/* Camera */}
      <a-entity camera look-controls position="0 0 0"></a-entity>

      {/* Sun */}
      <a-sphere
        position="0 0 -3"
        radius="0.5"
        color="yellow"
        animation="property: rotation; to: 0 360 0; loop: true; dur: 4000"
      ></a-sphere>

      {/* Earth Orbit */}
      <a-entity
        position="0 0 -3"
        animation="property: rotation; to: 0 360 0; loop: true; dur: 6000"
      >
        {/* Earth */}
        <a-sphere
          position="1 0 0"
          radius="0.2"
          color="blue"
        ></a-sphere>

        {/* Moon Orbit */}
        <a-entity
          position="1 0 0"
          animation="property: rotation; to: 0 360 0; loop: true; dur: 3000"
        >
          {/* Moon */}
          <a-sphere
            position="0.4 0 0"
            radius="0.08"
            color="gray"
          ></a-sphere>
        </a-entity>
      </a-entity>
    </a-scene>
  )
}

export default function App() {
  return (
    <>
      <h2>🌍 AR Solar System</h2>
      <ARScene />
    </>
  )
}