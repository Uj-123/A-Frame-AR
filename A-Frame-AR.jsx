import { useState } from 'react'
import 'aframe'

function ARScene({ color }) {
  return (
    <a-scene
      xr-mode="ar"
      renderer="colorManagement: true"
      embedded
      style={{ width: '100%', height: '80vh' }}
    >
      <a-box
  position="0 0 -0.8"
  color={color}
  scale="0.3 0.3 0.3"
  animation="property: rotation; to: 0 360 0; loop: true; dur: 2000"
></a-box>

      <a-entity camera look-controls></a-entity>
    </a-scene>
  )
}

export default function App() {
  const [clr, setClr] = useState('#4CC3D9')

  const toggle = () =>
    setClr(c => (c === '#4CC3D9' ? '#EF2D5E' : '#4CC3D9'))

  return (
    <>
      <h2 style={{ textAlign: 'center' }}>A-Frame AR Lab</h2>

      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <button onClick={toggle}>Toggle Color</button>
      </div>

      <ARScene color={clr} />
    </>
  )
}