import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

interface HeroCoffeeSceneProps {
  scrollProgressRef: React.MutableRefObject<number>
}

/** Creates a procedural Rosetta latte-art texture on rich roasted crema. */
function createLatteArtTexture(): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  const cx = size / 2
  const cy = size / 2

  // Base crema radial gradient
  const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.5)
  bg.addColorStop(0, '#8D5D42')
  bg.addColorStop(0.58, '#754B35')
  bg.addColorStop(0.88, '#533220')
  bg.addColorStop(1, '#3C2214')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, size, size)

  // Subtle crema micro-speckles
  for (let i = 0; i < 450; i++) {
    const angle = Math.random() * Math.PI * 2
    const rad = Math.random() * (size * 0.45)
    const x = cx + Math.cos(angle) * rad
    const y = cy + Math.sin(angle) * rad
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(242, 235, 221, 0.08)' : 'rgba(43, 27, 18, 0.14)'
    ctx.beginPath()
    ctx.arc(x, y, 0.8 + Math.random() * 1.8, 0, Math.PI * 2)
    ctx.fill()
  }

  // Stylized microfoam Rosetta leaves
  ctx.save()
  ctx.translate(cx, cy + 28)
  ctx.fillStyle = 'rgba(250, 248, 241, 0.92)'
  ctx.shadowColor = 'rgba(60, 34, 20, 0.35)'
  ctx.shadowBlur = 8

  for (let i = 0; i < 7; i++) {
    const yOff = -i * 22
    const spread = 68 - i * 7.5
    const thickness = 15 - i * 1.3

    // Left lobe
    ctx.beginPath()
    ctx.moveTo(0, yOff + 6)
    ctx.bezierCurveTo(-spread * 0.55, yOff - thickness, -spread, yOff + 8, -spread * 0.6, yOff + 22)
    ctx.bezierCurveTo(-spread * 0.25, yOff + 24, -6, yOff + 14, 0, yOff + 12)
    ctx.fill()

    // Right lobe
    ctx.beginPath()
    ctx.moveTo(0, yOff + 6)
    ctx.bezierCurveTo(spread * 0.55, yOff - thickness, spread, yOff + 8, spread * 0.6, yOff + 22)
    ctx.bezierCurveTo(spread * 0.25, yOff + 24, 6, yOff + 14, 0, yOff + 12)
    ctx.fill()
  }

  // Heart crown at top
  ctx.beginPath()
  ctx.arc(-11, -158, 12, 0, Math.PI * 2)
  ctx.arc(11, -158, 12, 0, Math.PI * 2)
  ctx.moveTo(-22, -154)
  ctx.lineTo(0, -134)
  ctx.lineTo(22, -154)
  ctx.fill()

  // Center draw line
  ctx.strokeStyle = 'rgba(250, 248, 241, 0.9)'
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(0, -162)
  ctx.lineTo(0, 62)
  ctx.stroke()
  ctx.restore()

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

/** Creates a sculpted 3D coffee bean geometry with a realistic central seam. */
function createCoffeeBeanGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, 24, 20)
  const pos = geo.attributes.position

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)

    // Elongate vertically & flatten back/front
    y *= 1.38
    x *= 0.96
    z *= 0.68

    // Carve S-curve crease on the +z side
    if (z > 0) {
      const sCurve = Math.sin(y * 1.4) * 0.1
      const distFromSeam = Math.abs(x - sCurve)
      const seamIndent = Math.exp(-distFromSeam * distFromSeam * 28) * 0.42
      const bellyCurve = 1 - Math.abs(y) * 0.12
      z -= seamIndent * bellyCurve
    } else {
      // Gently flatten underside slightly
      z *= 0.9
    }

    pos.setXYZ(i, x, y, z)
  }

  geo.computeVertexNormals()
  return geo
}

/** Creates a curved 3D botanical leaf geometry. */
function createLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(0, -0.95)
  shape.bezierCurveTo(0.45, -0.55, 0.56, 0.25, 0, 0.95)
  shape.bezierCurveTo(-0.56, 0.25, -0.45, -0.55, 0, -0.95)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
    curveSegments: 16,
  })

  // Apply gentle organic cup/arch along length & width
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const bend = y * y * 0.22 - x * x * 0.18
    pos.setZ(i, z + bend)
  }
  geo.computeVertexNormals()
  return geo
}

interface OrbitItem {
  id: number
  radius: number
  angle: number
  yOffset: number
  speed: number
  scale: number
  rotOffset: [number, number, number]
  spinSpeed: [number, number, number]
  variant: 'dark' | 'medium' | 'sage' | 'forest'
}

function CoffeeCupAssembly({
  scrollProgressRef,
  isMobile,
}: {
  scrollProgressRef: React.MutableRefObject<number>
  isMobile: boolean
}) {
  const rootGroup = useRef<THREE.Group>(null)
  const cupGroup = useRef<THREE.Group>(null)
  const beansGroup = useRef<THREE.Group>(null)
  const leavesGroup = useRef<THREE.Group>(null)
  const cremaRef = useRef<THREE.Mesh>(null)
  const steamRefs = useRef<(THREE.Mesh | null)[]>([])

  const { pointer } = useThree()

  // Procedural geometries & textures
  const latteTexture = useMemo(() => createLatteArtTexture(), [])
  const beanGeometry = useMemo(() => createCoffeeBeanGeometry(), [])
  const leafGeometry = useMemo(() => createLeafGeometry(), [])

  const { outerCupGeo, innerCupGeo, rimGeo, handleGeo, saucerGeo, saucerRimGeo } = useMemo(() => {
    // Outer stoneware cup profile
    const outerPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.62, 0.0),
      new THREE.Vector2(0.66, 0.08),
      new THREE.Vector2(0.84, 0.42),
      new THREE.Vector2(0.98, 0.92),
      new THREE.Vector2(1.04, 1.38),
      new THREE.Vector2(1.02, 1.44),
      new THREE.Vector2(0.94, 1.44),
    ]
    const outer = new THREE.LatheGeometry(outerPts, 64)

    // Inner cream ceramic liner
    const innerPts = [
      new THREE.Vector2(0.0, 0.18),
      new THREE.Vector2(0.56, 0.2),
      new THREE.Vector2(0.76, 0.55),
      new THREE.Vector2(0.91, 1.15),
      new THREE.Vector2(0.95, 1.43),
      new THREE.Vector2(0.99, 1.44),
    ]
    const inner = new THREE.LatheGeometry(innerPts, 64)

    // Cream lip rim torus
    const rim = new THREE.TorusGeometry(0.99, 0.042, 16, 64)

    // Ergonomic sculpted C-handle
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.97, 1.18, 0),
      new THREE.Vector3(1.36, 1.21, 0),
      new THREE.Vector3(1.48, 0.85, 0),
      new THREE.Vector3(1.3, 0.46, 0),
      new THREE.Vector3(0.82, 0.38, 0),
    ])
    const handle = new THREE.TubeGeometry(handleCurve, 36, 0.085, 16, false)

    // Matching sculptural saucer
    const saucerPts = [
      new THREE.Vector2(0.0, -0.14),
      new THREE.Vector2(0.65, -0.14),
      new THREE.Vector2(0.78, -0.1),
      new THREE.Vector2(1.25, -0.04),
      new THREE.Vector2(1.58, 0.07),
      new THREE.Vector2(1.62, 0.11),
      new THREE.Vector2(1.56, 0.13),
      new THREE.Vector2(1.18, 0.01),
      new THREE.Vector2(0.72, -0.05),
      new THREE.Vector2(0.0, -0.06),
    ]
    const saucer = new THREE.LatheGeometry(saucerPts, 64)
    const saucerRim = new THREE.TorusGeometry(1.58, 0.022, 12, 64)

    return {
      outerCupGeo: outer,
      innerCupGeo: inner,
      rimGeo: rim,
      handleGeo: handle,
      saucerGeo: saucer,
      saucerRimGeo: saucerRim,
    }
  }, [])

  // Clean up disposable Three.js resources
  useEffect(() => {
    return () => {
      latteTexture.dispose()
      beanGeometry.dispose()
      leafGeometry.dispose()
      outerCupGeo.dispose()
      innerCupGeo.dispose()
      rimGeo.dispose()
      handleGeo.dispose()
      saucerGeo.dispose()
      saucerRimGeo.dispose()
    }
  }, [
    latteTexture,
    beanGeometry,
    leafGeometry,
    outerCupGeo,
    innerCupGeo,
    rimGeo,
    handleGeo,
    saucerGeo,
    saucerRimGeo,
  ])

  const beans = useMemo<OrbitItem[]>(() => {
    const count = isMobile ? 12 : 18
    return Array.from({ length: count }, (_, i) => {
      const ring = i % 3
      const radius = 1.85 + ring * 0.45 + (i % 2) * 0.18
      return {
        id: i,
        radius,
        angle: (i / count) * Math.PI * 2,
        yOffset: (ring - 1) * 0.55 + Math.sin(i * 1.7) * 0.35,
        speed: 0.18 + (i % 4) * 0.055,
        scale: 0.11 + (i % 3) * 0.026,
        rotOffset: [i * 0.7, i * 1.1, i * 0.5],
        spinSpeed: [0.4 + (i % 3) * 0.25, 0.55 + (i % 2) * 0.3, 0.3],
        variant: i % 3 === 0 ? 'medium' : 'dark',
      }
    })
  }, [isMobile])

  const leaves = useMemo<OrbitItem[]>(() => {
    const count = isMobile ? 6 : 10
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      radius: 2.15 + (i % 3) * 0.5,
      angle: (i / count) * Math.PI * 2 + 0.4,
      yOffset: (i % 2 === 0 ? 1 : -1) * (0.4 + (i % 3) * 0.35),
      speed: 0.11 + (i % 3) * 0.03,
      scale: 0.32 + (i % 3) * 0.08,
      rotOffset: [0.4 + i * 0.5, i * 0.9, 0.3 * i],
      spinSpeed: [0.15, 0.22, 0.12],
      variant: i % 2 === 0 ? 'forest' : 'sage',
    }))
  }, [isMobile])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const scroll = scrollProgressRef.current

    if (rootGroup.current) {
      // Smooth pointer parallax + scroll choreography
      const targetRotY = pointer.x * 0.28 + scroll * 0.9
      const targetRotX = -pointer.y * 0.16 + 0.22 + scroll * 0.28
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(rootGroup.current.rotation.y, targetRotY, delta * 3.5)
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(rootGroup.current.rotation.x, targetRotX, delta * 3.5)

      // Elevate gently on scroll
      const targetY = -0.38 + scroll * 0.65
      rootGroup.current.position.y = THREE.MathUtils.lerp(rootGroup.current.position.y, targetY, delta * 4)
    }

    if (cupGroup.current) {
      // Subtle organic levitation
      cupGroup.current.position.y = Math.sin(t * 1.1) * 0.045
      cupGroup.current.rotation.z = Math.sin(t * 0.75) * 0.025 - scroll * 0.12
    }

    if (cremaRef.current) {
      cremaRef.current.rotation.z = Math.sin(t * 0.35) * 0.06
    }

    // Orbiting coffee beans with scroll dispersion
    if (beansGroup.current) {
      beansGroup.current.children.forEach((child, idx) => {
        const b = beans[idx]
        if (!b) return
        const expand = 1 + scroll * 0.85
        const curAngle = b.angle + t * b.speed + scroll * 1.6
        const r = b.radius * expand
        child.position.set(
          Math.cos(curAngle) * r,
          b.yOffset + Math.sin(t * 1.2 + b.id) * 0.14 + scroll * (b.id % 2 === 0 ? 0.5 : -0.3),
          Math.sin(curAngle) * r * 0.78
        )
        child.rotation.x = b.rotOffset[0] + t * b.spinSpeed[0]
        child.rotation.y = b.rotOffset[1] + t * b.spinSpeed[1]
        child.rotation.z = b.rotOffset[2] + t * b.spinSpeed[2]
      })
    }

    // Orbiting botanical leaves
    if (leavesGroup.current) {
      leavesGroup.current.children.forEach((child, idx) => {
        const lf = leaves[idx]
        if (!lf) return
        const expand = 1 + scroll * 0.7
        const curAngle = lf.angle - t * lf.speed - scroll * 1.1
        const r = lf.radius * expand
        child.position.set(
          Math.cos(curAngle) * r,
          lf.yOffset + Math.cos(t * 0.9 + lf.id) * 0.16,
          Math.sin(curAngle) * r * 0.82
        )
        child.rotation.x = lf.rotOffset[0] + Math.sin(t * 0.7 + lf.id) * 0.25
        child.rotation.y = lf.rotOffset[1] + t * lf.spinSpeed[1]
        child.rotation.z = lf.rotOffset[2] + Math.cos(t * 0.6 + lf.id) * 0.2
      })
    }

    // Gentle rising steam wisps
    steamRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const cycle = (t * 0.38 + i * 0.22) % 1
      mesh.position.y = 1.55 + cycle * 1.15
      mesh.position.x = Math.sin(t * 1.4 + i * 1.7) * (0.09 + cycle * 0.12) + (i - 2) * 0.08
      mesh.position.z = Math.cos(t * 1.1 + i) * 0.08
      const s = 0.65 + cycle * 0.9
      mesh.scale.set(s, s * 1.35, s)
      const mat = mesh.material as THREE.MeshBasicMaterial
      mat.opacity = Math.sin(cycle * Math.PI) * 0.16 * (1 - scroll * 0.8)
    })
  })

  return (
    <group ref={rootGroup} position={[0, -0.38, 0]} scale={isMobile ? 0.78 : 0.96}>
      {/* Main Floating Cup + Saucer */}
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.22}>
        <group ref={cupGroup} rotation={[0.08, -0.55, 0]}>
          {/* Outer Forest Green Glazed Cup */}
          <mesh geometry={outerCupGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#183C2E"
              roughness={0.26}
              metalness={0.04}
              clearcoat={0.72}
              clearcoatRoughness={0.18}
            />
          </mesh>

          {/* Inner Cream Stoneware Wall */}
          <mesh geometry={innerCupGeo} receiveShadow>
            <meshStandardMaterial color="#FAF8F1" roughness={0.35} metalness={0.02} side={THREE.DoubleSide} />
          </mesh>

          {/* Cream Rim Accent */}
          <mesh geometry={rimGeo} position={[0, 1.435, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <meshPhysicalMaterial color="#FAF8F1" roughness={0.24} clearcoat={0.5} />
          </mesh>

          {/* Sculpted Handle */}
          <mesh geometry={handleGeo} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#183C2E"
              roughness={0.26}
              metalness={0.04}
              clearcoat={0.72}
              clearcoatRoughness={0.18}
            />
          </mesh>

          {/* Espresso + Latte Art Surface */}
          <mesh ref={cremaRef} position={[0, 1.24, 0]} rotation={[-Math.PI / 2, 0, 0.35]} receiveShadow>
            <circleGeometry args={[0.915, 64]} />
            <meshPhysicalMaterial
              map={latteTexture}
              roughness={0.22}
              metalness={0.02}
              clearcoat={0.42}
              clearcoatRoughness={0.25}
            />
          </mesh>

          {/* Warm Cream Saucer */}
          <mesh geometry={saucerGeo} position={[0, -0.02, 0]} castShadow receiveShadow>
            <meshPhysicalMaterial
              color="#FAF8F1"
              roughness={0.28}
              metalness={0.02}
              clearcoat={0.55}
              clearcoatRoughness={0.2}
            />
          </mesh>

          {/* Forest Green Saucer Rim Detail */}
          <mesh geometry={saucerRimGeo} position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#183C2E" roughness={0.35} />
          </mesh>

          {/* Rising Steam Wisps */}
          {[0, 1, 2, 3, 4].map((idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                steamRefs.current[idx] = el
              }}
              position={[0, 1.6, 0]}
            >
              <sphereGeometry args={[0.14, 14, 14]} />
              <meshBasicMaterial color="#FAF8F1" transparent opacity={0.12} depthWrite={false} />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Dynamic Orbiting Roasted Coffee Beans */}
      <group ref={beansGroup}>
        {beans.map((bean) => (
          <mesh key={bean.id} geometry={beanGeometry} scale={bean.scale} castShadow>
            <meshStandardMaterial
              color={bean.variant === 'dark' ? '#4C2E1E' : '#754B35'}
              roughness={0.42}
              metalness={0.05}
            />
          </mesh>
        ))}
      </group>

      {/* Floating 3D Botanical Leaves */}
      <group ref={leavesGroup}>
        {leaves.map((leaf) => (
          <mesh key={leaf.id} geometry={leafGeometry} scale={leaf.scale} castShadow>
            <meshPhysicalMaterial
              color={leaf.variant === 'forest' ? '#456B48' : '#A6B58B'}
              roughness={0.46}
              metalness={0.02}
              clearcoat={0.22}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

export function HeroCoffeeScene({ scrollProgressRef }: HeroCoffeeSceneProps) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return (
    <div className="w-full h-full relative" aria-label="Interactive 3D Green & Bean ceramic coffee cup with floating beans and botanical leaves">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.4] : [1, 1.85]}
        camera={{ position: [0, 1.25, isMobile ? 6.1 : 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        {/* Warm Sunlight + Botanical Fill Lighting */}
        <ambientLight intensity={0.68} color="#FAF8F1" />
        <directionalLight
          position={[5.5, 7.5, 4.5]}
          intensity={2.2}
          color="#FFF3DF"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-5, 2.5, -3]} intensity={0.85} color="#A6B58B" />
        <pointLight position={[0, 3.2, 2.5]} intensity={0.65} color="#F2EBDD" />

        {/* Studio Lightformer Environment (offline-safe, zero external HDR fetches) */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer form="circle" intensity={2.4} position={[0, 5, -4]} scale={8} color="#FFF6E8" />
            <Lightformer form="ring" intensity={1.1} position={[-6, 2, 2]} scale={5} color="#A6B58B" />
            <Lightformer form="rect" intensity={1.6} position={[6, 1, 3]} scale={[6, 3, 1]} color="#F2EBDD" />
          </group>
        </Environment>

        <CoffeeCupAssembly scrollProgressRef={scrollProgressRef} isMobile={isMobile} />

        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.34}
          scale={8.5}
          blur={2.4}
          far={3.5}
          color="#183C2E"
        />
      </Canvas>
    </div>
  )
}
