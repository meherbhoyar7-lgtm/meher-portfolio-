import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, useReducedMotion } from 'framer-motion';
import WebGLErrorBoundary from './WebGLBoundary';
import { isWebGLAvailable } from '../../utils/webgl';

/* ═══════════════════════════════════════════════════
   1. Studio Backdrop Cyclorama Shader (Layer A, Z=-0.32)
      Draws soft cursor-tracked studio spotlight + subtle
      cast shadow of the portrait silhouette behind Meher.
   ═══════════════════════════════════════════════════ */

const backdropVertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const backdropFragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uOpacity;
  uniform float uTime;

  void main() {
    // Soft studio key spotlight following cursor smoothly behind the portrait
    vec2 lightPos = vec2(0.5 + uMouse.x * 0.18, 0.56 + uMouse.y * 0.14);
    float dLight = distance(vUv, lightPos);
    float spot = smoothstep(0.68, 0.04, dLight);

    // Subtle cool-silver & restrained indigo studio tone on dark obsidian wall
    vec3 baseCol = vec3(0.032, 0.032, 0.044);
    vec3 glowCol = mix(vec3(0.11, 0.10, 0.19), vec3(0.16, 0.15, 0.28), spot);
    vec3 col = mix(baseCol, glowCol, spot * 0.85);

    // Subtle cast shadow from the portrait depth silhouette shifted opposite to cursor light
    vec2 shadowUv = vUv + vec2(uMouse.x * 0.025 + 0.015, uMouse.y * 0.02 - 0.02);
    float occ = texture2D(uDepthMap, clamp(shadowUv, 0.0, 1.0)).r;
    col *= (1.0 - occ * 0.42);

    // Soft elliptical border fade so backdrop integrates seamlessly into page background
    float edgeX = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
    float edgeY = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.82, vUv.y);
    float alpha = edgeX * edgeY * 0.92 * uOpacity;

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ═══════════════════════════════════════════════════
   2. Depth-Displaced Portrait Shader (Layer B, Z=0)
      Real 2.5D sculptural relief + normal-computed
      directional studio rim lighting.
   ═══════════════════════════════════════════════════ */

const portraitVertexShader = `
  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewPos;

  uniform sampler2D uDepthMap;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uDepthScale;
  uniform float uReducedMotion;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float d = texture2D(uDepthMap, uv).r;
    vDepth = d;

    // Gentle living micro-motion (disabled under reduced motion)
    float breath = (1.0 - uReducedMotion) * sin(uTime * 1.1) * 0.008 * d;

    // Subtle cursor-proximity depth response
    vec2 mouseUv = uMouse * 0.25 + 0.5;
    float mDist = distance(uv, mouseUv);
    float mousePush = (1.0 - uReducedMotion) * smoothstep(0.45, 0.0, mDist) * 0.018 * d;

    pos.z += d * uDepthScale + breath + mousePush;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const portraitFragmentShader = `
  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vViewPos;

  uniform sampler2D uTexture;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uOpacity;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    if (tex.a < 0.02) discard;

    // Finite-difference surface normals from anatomical depth map
    vec2 texel = vec2(1.0 / 500.0, 1.0 / 500.0);
    float dL = texture2D(uDepthMap, vUv - vec2(texel.x, 0.0)).r;
    float dR = texture2D(uDepthMap, vUv + vec2(texel.x, 0.0)).r;
    float dD = texture2D(uDepthMap, vUv - vec2(0.0, texel.y)).r;
    float dU = texture2D(uDepthMap, vUv + vec2(0.0, texel.y)).r;

    vec3 normal = normalize(vec3((dL - dR) * 2.2, (dD - dU) * 2.2, 0.58));
    vec3 viewDir = normalize(vViewPos);

    // Cursor-steered studio key & subtle back rim light
    vec3 keyDir = normalize(vec3(uMouse.x * 0.7 + 0.25, uMouse.y * 0.5 + 0.45, 0.88));
    vec3 rimDir = normalize(vec3(-0.7 - uMouse.x * 0.35, 0.45, 0.25));

    float keyDiff = max(dot(normal, keyDir), 0.0);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);
    float rimMask = smoothstep(0.08, 0.45, vDepth) * fresnel;

    // Preserve exact skin tone, hair texture & expression with restrained studio grading
    vec3 color = tex.rgb;
    color = mix(color, color * (0.9 + 0.18 * keyDiff), 0.3);

    // Subtle cool silver/violet sculptural rim on outer contour only
    vec3 rimTint = vec3(0.68, 0.66, 0.96);
    color += rimTint * rimMask * 0.28;

    float backRim = max(dot(normal, rimDir), 0.0) * fresnel * smoothstep(0.1, 0.4, vDepth);
    color += vec3(0.55, 0.62, 0.92) * backRim * 0.16;

    float finalAlpha = tex.a * uOpacity;
    if (finalAlpha < 0.01) discard;

    gl_FragColor = vec4(color, finalAlpha);
  }
`;

function StudioPortraitRig({ scrollProgressRef, isMobile, reducedMotion }) {
  const rigRef = useRef();
  const backdropMatRef = useRef();
  const portraitMatRef = useRef();
  const frameRef = useRef();
  const mouseTarget = useRef(new THREE.Vector2(0, 0));
  const mouseCurrent = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const [colorTex, depthTex] = useLoader(THREE.TextureLoader, [
    '/assets/meher-cutout.png',
    '/assets/meher-depth.png',
  ]);

  const backdropUniforms = useMemo(() => ({
    uDepthMap: { value: depthTex },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uOpacity: { value: 1.0 },
    uTime: { value: 0 },
  }), [depthTex]);

  const portraitUniforms = useMemo(() => ({
    uTexture: { value: colorTex },
    uDepthMap: { value: depthTex },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uDepthScale: { value: 0.32 },
    uOpacity: { value: 1.0 },
    uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
  }), [colorTex, depthTex, reducedMotion]);

  useEffect(() => {
    const onPointerMove = (e) => {
      mouseTarget.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((state) => {
    if (!rigRef.current || !portraitMatRef.current || !backdropMatRef.current) return;

    const elapsed = state.clock.elapsedTime;
    const progress = scrollProgressRef?.current ?? 0;

    mouseCurrent.current.lerp(mouseTarget.current, reducedMotion ? 0.16 : 0.055);

    portraitMatRef.current.uniforms.uTime.value = elapsed;
    portraitMatRef.current.uniforms.uMouse.value.copy(mouseCurrent.current);
    portraitMatRef.current.uniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;

    backdropMatRef.current.uniforms.uTime.value = elapsed;
    backdropMatRef.current.uniforms.uMouse.value.copy(mouseCurrent.current);

    // Scroll choreography:
    // Opening (0.0 -> 0.14): Centered studio bust above monumental headline
    // Story (0.14 -> 0.52): Smoothly glides right & pivots in 3D perspective while editorial story crosses left
    // Exit (0.76 -> 1.0): Recedes smoothly into Z-depth
    let targetX = 0;
    let targetY = isMobile ? 0.36 : 0.24;
    let targetZ = 0;
    let targetRotY = 0;
    let targetRotX = 0;
    let targetScale = 1.0;
    let targetOpacity = 1.0;

    if (!isMobile) {
      if (progress <= 0.5) {
        const t = THREE.MathUtils.smoothstep(progress, 0.08, 0.46);
        targetX = THREE.MathUtils.lerp(0, viewport.width * 0.23, t);
        targetY = THREE.MathUtils.lerp(0.24, 0.0, t);
        targetZ = THREE.MathUtils.lerp(0, -0.25, t);
        targetRotY = THREE.MathUtils.lerp(0, -0.18, t);
        targetRotX = THREE.MathUtils.lerp(0, 0.03, t);
        targetScale = THREE.MathUtils.lerp(1.0, 0.92, t);
      } else if (progress <= 0.78) {
        targetX = viewport.width * 0.23;
        targetY = 0.0;
        targetZ = -0.25;
        targetRotY = -0.18;
        targetRotX = 0.03;
        targetScale = 0.92;
      } else {
        const t = THREE.MathUtils.smoothstep(progress, 0.78, 1.0);
        targetX = THREE.MathUtils.lerp(viewport.width * 0.23, viewport.width * 0.28, t);
        targetZ = THREE.MathUtils.lerp(-0.25, -1.65, t);
        targetRotY = THREE.MathUtils.lerp(-0.18, -0.35, t);
        targetScale = THREE.MathUtils.lerp(0.92, 0.72, t);
        targetOpacity = THREE.MathUtils.lerp(1.0, 0.0, t);
      }
    } else {
      const t = THREE.MathUtils.smoothstep(progress, 0.15, 0.65);
      targetY = THREE.MathUtils.lerp(0.36, 0.52, t);
      targetZ = THREE.MathUtils.lerp(0, -0.8, t);
      targetOpacity = THREE.MathUtils.lerp(1.0, 0.0, t);
    }

    const floatY = reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.025;
    const mouseTiltY = reducedMotion ? 0 : mouseCurrent.current.x * 0.16;
    const mouseTiltX = reducedMotion ? 0 : -mouseCurrent.current.y * 0.10;

    rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, targetX, 0.075);
    rigRef.current.position.y = THREE.MathUtils.lerp(rigRef.current.position.y, targetY + floatY, 0.075);
    rigRef.current.position.z = THREE.MathUtils.lerp(rigRef.current.position.z, targetZ, 0.075);

    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY + mouseTiltY, 0.065);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX + mouseTiltX, 0.065);

    const sc = THREE.MathUtils.lerp(rigRef.current.scale.x, targetScale, 0.08);
    rigRef.current.scale.set(sc, sc, 1);

    // Subtle foreground frame parallax counter-shift
    if (frameRef.current) {
      frameRef.current.position.x = THREE.MathUtils.lerp(
        frameRef.current.position.x,
        reducedMotion ? 0 : mouseCurrent.current.x * 0.08,
        0.08
      );
      frameRef.current.position.y = THREE.MathUtils.lerp(
        frameRef.current.position.y,
        reducedMotion ? 0 : mouseCurrent.current.y * 0.06,
        0.08
      );
    }

    // Subtle camera perspective drift following mouse (using state.camera cleanly inside useFrame)
    if (!reducedMotion && state.camera) {
      const nextCamX = THREE.MathUtils.lerp(state.camera.position.x, mouseCurrent.current.x * 0.12, 0.04);
      const nextCamY = THREE.MathUtils.lerp(state.camera.position.y, mouseCurrent.current.y * 0.08, 0.04);
      state.camera.position.set(nextCamX, nextCamY, state.camera.position.z);
      state.camera.lookAt(0, 0, 0);
    }

    const smoothedOp = THREE.MathUtils.lerp(portraitMatRef.current.uniforms.uOpacity.value, targetOpacity, 0.1);
    portraitMatRef.current.uniforms.uOpacity.value = smoothedOp;
    backdropMatRef.current.uniforms.uOpacity.value = smoothedOp;
  });

  // Restrained, natural bust proportion (~58% of viewport height so head is never giant!)
  const size = isMobile
    ? Math.min(viewport.width * 0.92, 1.55)
    : Math.min(viewport.height * 0.58, 2.05);

  const bracketOffset = size * 0.48;

  return (
    <group ref={rigRef}>
      {/* Layer A: Lit Studio Cyclorama Wall with Soft Cast Shadow */}
      <mesh position={[0, 0, -0.32]}>
        <planeGeometry args={[size * 1.45, size * 1.45]} />
        <shaderMaterial
          ref={backdropMatRef}
          vertexShader={backdropVertexShader}
          fragmentShader={backdropFragmentShader}
          uniforms={backdropUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Layer B: Depth-Displaced 3D Portrait */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[size, size, 140, 140]} />
        <shaderMaterial
          ref={portraitMatRef}
          vertexShader={portraitVertexShader}
          fragmentShader={portraitFragmentShader}
          uniforms={portraitUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Layer C: Minimal Architectural Corner Marks floating forward in Z */}
      <group ref={frameRef} position={[0, 0, 0.26]}>
        {[
          [-bracketOffset, bracketOffset, 1, -1],
          [bracketOffset, bracketOffset, -1, -1],
          [-bracketOffset, -bracketOffset, 1, 1],
          [bracketOffset, -bracketOffset, -1, 1],
        ].map(([bx, by, dx, dy], idx) => (
          <group key={idx} position={[bx, by, 0]}>
            <mesh position={[dx * 0.05, 0, 0]}>
              <planeGeometry args={[0.1, 0.004]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
            </mesh>
            <mesh position={[0, dy * 0.05, 0]}>
              <planeGeometry args={[0.004, 0.1]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ═══════════════════════════════════════════════════
   Fallback 2.5D CSS Portrait (when WebGL unavailable)
   ═══════════════════════════════════════════════════ */

function PortraitFallback({ isMobile }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e) => {
      setTilt({
        x: -(e.clientY / window.innerHeight - 0.5) * 10,
        y: (e.clientX / window.innerWidth - 0.5) * 12,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [prefersReduced]);

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: isMobile ? '18vh' : '12vh',
      pointerEvents: 'none',
    }}>
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          width: isMobile ? 'min(74vw, 300px)' : 'min(36vw, 420px)',
          perspective: 1000,
        }}
      >
        <img
          src="/assets/meher-cutout.png"
          alt="Meher Bhoyar"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            filter: 'drop-shadow(0 20px 50px rgba(124,108,246,0.18))',
          }}
        />
      </motion.div>
    </div>
  );
}

const PortraitScene = ({ scrollProgressRef }) => {
  const prefersReduced = useReducedMotion();
  const [webglOk] = useState(() => isWebGLAvailable());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 860 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 860);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!webglOk) {
    return <PortraitFallback isMobile={isMobile} />;
  }

  return (
    <WebGLErrorBoundary fallback={<PortraitFallback isMobile={isMobile} />}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.3], fov: 40 }}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <React.Suspense fallback={null}>
          <StudioPortraitRig
            scrollProgressRef={scrollProgressRef}
            isMobile={isMobile}
            reducedMotion={!!prefersReduced}
          />
        </React.Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
};

export default PortraitScene;
