import { useEffect, useRef, useState } from "react"

// line drawings. Every string is one line of the picture, it is drawn one after the other
const drawings = {
  student: {
    viewBox: "0 0 380 320",
    paths: [
      "M10 300 H370",
      "M200 60 H350",
      "M214 60 V30 H230 V60",
      "M236 60 V22 H250 V60",
      "M256 60 V34 H276 V60",
      "M284 60 V40 H300 V60",
      "M170 206 H366 V214 H170 Z",
      "M184 214 V300",
      "M352 214 V300",
      "M262 222 H346 V256 H262 Z",
      "M300 239 H308",
      "M228 206 L240 142 H318 L330 206",
      "M214 206 H340",
      "M178 206 V190 H196 V206",
      "M196 194 Q206 196 196 203",
      "M52 236 H150 V244 H52 Z",
      "M56 236 L44 142 Q42 134 50 134 H62 Q70 134 72 142 L82 236",
      "M62 244 V300",
      "M140 244 V300",
      "M62 276 H140",
      "M112 112 A24 24 0 1 0 160 112 A24 24 0 1 0 112 112",
      "M110 106 Q112 80 138 82 Q164 84 160 106",
      "M98 90 A10 10 0 1 0 118 90 A10 10 0 1 0 98 90",
      "M150 112 H154",
      "M146 124 Q152 129 158 123",
      "M130 136 V148",
      "M144 136 V148",
      "M110 150 Q96 192 100 234",
      "M110 150 Q130 142 148 152",
      "M148 152 Q164 192 152 234",
      "M146 160 Q186 176 222 194",
      "M144 180 Q184 194 222 204",
      "M150 234 H200 Q212 234 214 246 V298 H234",
      "M104 246 H196 V298",
      "M18 300 L24 268 H54 L60 300",
      "M39 268 Q20 250 26 226 Q42 240 39 268",
      "M39 262 Q58 246 56 222 Q40 236 39 262",
      "M39 268 V236",
    ],
  },
  chair: {
    viewBox: "0 0 160 200",
    paths: [
      "M30 110 H116 V122 H30 Z",
      "M34 110 L22 34 Q20 24 30 24 H46 Q54 24 56 34 L66 110",
      "M40 122 L32 188",
      "M106 122 L114 188",
      "M36 158 H110",
      "M28 190 H44",
      "M102 190 H120",
    ],
  },
  screen: {
    viewBox: "0 0 220 170",
    paths: [
      "M20 16 H200 V106 H20 Z",
      "M40 90 L78 62 L112 74 L152 40 L180 52",
      "M40 90 H180",
      "M110 106 V150",
      "M76 152 H144",
      "M92 152 L110 138 L128 152",
    ],
  },
  shelf: {
    viewBox: "0 0 300 70",
    paths: [
      "M6 64 H294",
      "M16 64 V26 H34 V64",
      "M38 64 V12 H56 V64",
      "M60 64 V32 H76 V64",
      "M80 64 V18 H100 V64",
      "M104 64 V28 H120 V64",
      "M124 64 L146 22 L160 28 L140 64",
      "M168 64 V16 H188 V64",
      "M192 64 V34 H206 V64",
      "M210 64 V10 H230 V64",
      "M234 64 V24 H252 V64",
      "M256 64 V30 H278 V64",
    ],
  },
  desk: {
    viewBox: "0 0 300 200",
    paths: [
      "M10 100 H290 V112 H10 Z",
      "M30 112 V190",
      "M270 112 V190",
      "M170 114 H262 V152 H170 Z",
      "M212 133 H220",
      "M40 100 V84 H100 V100",
      "M44 84 V70 H96 V84",
      "M50 78 H90",
      "M200 100 H236",
      "M218 100 L226 62 L192 42",
      "M180 36 L206 50 L198 64 L172 48 Z",
    ],
  },
  plant: {
    viewBox: "0 0 120 200",
    paths: [
      "M28 142 H92 L84 192 H36 Z",
      "M24 142 H96",
      "M60 142 V70",
      "M60 112 Q28 104 24 70 Q52 74 60 112",
      "M60 96 Q92 88 98 56 Q70 60 60 96",
      "M60 72 Q46 50 56 20 Q72 44 60 72",
      "M60 128 Q82 124 96 106 Q80 104 60 128",
    ],
  },
}

// the lines are drawn when the picture comes into view (at once if the visitor wants less motion)
const Sketch = ({ name, className = "" }) => {
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(
    !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const drawing = drawings[name]

  useEffect(() => {
    if (drawn) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [drawn])

  return (
    <svg
      ref={ref}
      viewBox={drawing.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {drawing.paths.map((path, index) => (
        <path
          key={index}
          d={path}
          pathLength="1"
          style={{
            strokeDasharray: 1,
            strokeDashoffset: drawn ? 0 : 1,
            transition: "stroke-dashoffset 1.2s ease-out",
            transitionDelay: index * 70 + "ms",
          }}
        />
      ))}
    </svg>
  )
}

export default Sketch
