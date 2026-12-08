import { useEffect, useRef, useState } from "react"
import {
  AmbientLight,
  BoxGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  WebGLRenderer,
} from "three"
import Sketch from "./Sketch"

// does this browser have WebGL? If not, a line drawing of the chair is shown instead
const hasWebGL = () => {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
  } catch {
    return false
  }
}

// one flat coloured part with a dark outline, so the model looks like a sketch
const addPart = (parent, geometry, color, x, y, z) => {
  // the faces are pushed back a little, so the outline lines are not hidden by them
  const material = new MeshLambertMaterial({ color, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })
  const mesh = new Mesh(geometry, material)
  mesh.position.set(x, y, z)
  mesh.add(new LineSegments(new EdgesGeometry(geometry), new LineBasicMaterial({ color: 0x263638 })))
  parent.add(mesh)
  return mesh
}

// builds the chair, the desk and the plant
const buildRoom = () => {
  const room = new Group()

  const floor = addPart(room, new CircleGeometry(3.9, 40), 0xf1ddd3, 0, 0, 0)
  floor.rotation.x = -Math.PI / 2

  // the chair
  const chair = new Group()
  chair.rotation.y = -0.45
  addPart(chair, new BoxGeometry(1.8, 0.22, 1.8), 0x2f4a4d, 0, 1.25, 0)
  const back = addPart(chair, new BoxGeometry(1.8, 1.8, 0.22), 0x2f4a4d, 0, 2.25, -0.8)
  back.rotation.x = -0.12
  const legX = [-0.75, 0.75]
  const legZ = [-0.75, 0.75]
  legX.forEach((x) => {
    legZ.forEach((z) => {
      addPart(chair, new BoxGeometry(0.18, 1.15, 0.18), 0x1d3436, x, 0.58, z)
    })
  })
  room.add(chair)

  // the desk behind it, with books and a lamp
  addPart(room, new BoxGeometry(4, 0.2, 1.5), 0xe9c2b3, -1.4, 2.1, -2.6)
  addPart(room, new BoxGeometry(0.18, 2, 1.4), 0xd9a995, -3.3, 1, -2.6)
  addPart(room, new BoxGeometry(0.18, 2, 1.4), 0xd9a995, 0.5, 1, -2.6)
  addPart(room, new BoxGeometry(3.6, 0.12, 1.2), 0xd9a995, -1.4, 1.1, -2.6)
  addPart(room, new BoxGeometry(0.7, 0.35, 0.9), 0x126f73, -2.5, 2.38, -2.6)
  addPart(room, new BoxGeometry(0.6, 0.3, 0.8), 0xf7f1e9, -2.5, 2.7, -2.6)
  addPart(room, new CylinderGeometry(0.28, 0.32, 0.1, 12), 0x2f4a4d, -0.2, 2.25, -2.6)
  addPart(room, new CylinderGeometry(0.04, 0.04, 1.1, 6), 0x2f4a4d, -0.2, 2.8, -2.6)
  addPart(room, new ConeGeometry(0.38, 0.4, 10), 0x168b88, -0.2, 3.4, -2.6)

  // the plant on the right
  addPart(room, new CylinderGeometry(0.5, 0.38, 0.8, 10), 0xe9c2b3, 2.6, 0.4, -0.8)
  const leafAngles = [0, 1.3, 2.6, 3.9, 5.2]
  leafAngles.forEach((angle, index) => {
    const leaf = addPart(room, new ConeGeometry(0.2, 1.4, 6), 0x168b88, 2.6 + Math.sin(angle) * 0.3, 1.5, -0.8 + Math.cos(angle) * 0.3)
    leaf.rotation.z = -Math.sin(angle) * 0.5
    leaf.rotation.x = Math.cos(angle) * 0.45
    leaf.scale.y = 0.8 + index * 0.1
  })
  addPart(room, new SphereGeometry(0.35, 8, 6), 0x126f73, 2.6, 2.1, -0.8)

  return room
}

// the 3D scene behind the room cards. The chair stays in its place, it only turns a little when another card is chosen
const ChairScene = ({ activeIndex, className = "" }) => {
  const containerRef = useRef(null)
  const targetRotation = useRef(0)
  const [supported] = useState(hasWebGL)

  // a new card -> a new angle
  useEffect(() => {
    targetRotation.current = -0.35 + activeIndex * 0.3
  }, [activeIndex])

  useEffect(() => {
    if (!supported) {
      return
    }
    const container = containerRef.current

    const scene = new Scene()
    scene.add(new AmbientLight(0xffffff, 1.1))
    const sun = new DirectionalLight(0xffffff, 1.6)
    sun.position.set(4, 8, 6)
    scene.add(sun)

    const room = buildRoom()
    scene.add(room)

    const camera = new PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0.8, 4.6, 12.5)
    camera.lookAt(0.2, 1.6, -0.6)

    const renderer = new WebGLRenderer({ alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const resize = () => {
      const width = container.clientWidth
      const height = container.clientHeight
      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(container)

    // nothing is drawn while the scene is out of view
    let inView = true
    const viewObserver = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting
    })
    viewObserver.observe(container)

    let frame
    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!inView) {
        return
      }
      room.rotation.y += (targetRotation.current - room.rotation.y) * 0.06
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      viewObserver.disconnect()
      scene.traverse((item) => {
        if (item.geometry) {
          item.geometry.dispose()
        }
        if (item.material) {
          item.material.dispose()
        }
      })
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [supported])

  if (!supported) {
    return <Sketch name="chair" className={"mx-auto h-full text-ink " + className} />
  }
  return <div ref={containerRef} className={className}></div>
}

export default ChairScene
