/**
 * KINEMATICA — Playable 3D Capture-the-Flag Robot Viewer (Three.js)
 * Works over both file:// and http(s):// via global THREE + OrbitControls.
 */
(() => {
  "use strict";

  const container = document.getElementById("robot-3d-viewport");
  const fallback = document.getElementById("robot-3d-fallback");
  const statusEl = document.getElementById("robot-3d-status");

  if (!container || typeof window.THREE === "undefined" || !THREE.OrbitControls) {
    if (fallback) fallback.hidden = false;
    return;
  }

  try {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1220);

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(4.6, 3.3, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.6;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.9;

    // Lighting
    scene.add(new THREE.AmbientLight(0xe8f0f7, 0.65));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const cyanFill = new THREE.PointLight(0x00b8d9, 2.2, 16);
    cyanFill.position.set(-4, 3, 3);
    scene.add(cyanFill);

    const rimLight = new THREE.DirectionalLight(0x00b8d9, 0.75);
    rimLight.position.set(-5, 4, -5);
    scene.add(rimLight);

    // Arena Grid Floor & Boundary
    const grid = new THREE.GridHelper(14, 28, 0x00b8d9, 0x14243a);
    scene.add(grid);

    const arenaBorder = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-5.5, 0.02, -5.5),
        new THREE.Vector3(5.5, 0.02, -5.5),
        new THREE.Vector3(5.5, 0.02, 5.5),
        new THREE.Vector3(-5.5, 0.02, 5.5)
      ]),
      new THREE.LineBasicMaterial({ color: 0x00b8d9, transparent: true, opacity: 0.45 })
    );
    scene.add(arenaBorder);

    // Materials
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x14243a, metalness: 0.55, roughness: 0.35 });
    const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x0d1726, metalness: 0.7, roughness: 0.3 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x10141c, metalness: 0.15, roughness: 0.85 });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x00b8d9,
      emissive: 0x00b8d9,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.25
    });
    const aluminumMat = new THREE.MeshStandardMaterial({ color: 0xc8d6e5, metalness: 0.8, roughness: 0.25 });
    const flagMat = new THREE.MeshStandardMaterial({
      color: 0x00b8d9,
      emissive: 0x00758c,
      emissiveIntensity: 0.55,
      side: THREE.DoubleSide,
      roughness: 0.35
    });

    // Robot Root Group
    const robot = new THREE.Group();
    robot.position.set(0, 0, -1.2);
    scene.add(robot);

    // 1. Main Chassis Body
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.34, 1.9), chassisMat);
    lowerBody.position.y = 0.4;
    lowerBody.castShadow = true;
    robot.add(lowerBody);

    const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.14, 1.6), darkMetalMat);
    upperDeck.position.set(0, 0.64, -0.05);
    upperDeck.castShadow = true;
    robot.add(upperDeck);

    // Cyan LED Accent Strips
    const stripGeo = new THREE.BoxGeometry(0.04, 0.05, 1.7);
    const leftStrip = new THREE.Mesh(stripGeo, cyanGlowMat);
    leftStrip.position.set(-0.76, 0.45, 0);
    const rightStrip = new THREE.Mesh(stripGeo, cyanGlowMat);
    rightStrip.position.set(0.76, 0.45, 0);
    robot.add(leftStrip, rightStrip);

    // Front Sensor Bar
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.12, 0.14), darkMetalMat);
    frontBumper.position.set(0, 0.36, 0.98);
    robot.add(frontBumper);

    const sensorEyeGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.06, 16);
    sensorEyeGeo.rotateX(Math.PI / 2);
    [-0.36, 0, 0.36].forEach((xPos) => {
      const eye = new THREE.Mesh(sensorEyeGeo, cyanGlowMat);
      eye.position.set(xPos, 0.37, 1.05);
      robot.add(eye);
    });

    // 2. Four Drive Wheels
    const wheels = [];
    const wheelPositions = [
      [-0.86, 0.3, 0.6],
      [0.86, 0.3, 0.6],
      [-0.86, 0.3, -0.6],
      [0.86, 0.3, -0.6]
    ];

    wheelPositions.forEach(([wx, wy, wz]) => {
      const wheelGroup = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 24), tireMat);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.22, 16), aluminumMat);
      hub.rotation.z = Math.PI / 2;

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.018, 10, 24), cyanGlowMat);
      rim.rotation.y = Math.PI / 2;
      rim.position.x = wx > 0 ? 0.1 : -0.1;

      wheelGroup.add(tire, hub, rim);
      wheelGroup.position.set(wx, wy, wz);
      robot.add(wheelGroup);
      wheels.push(wheelGroup);
    });

    // 3. 360° Perception / LiDAR Turret
    const turretBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.15, 24), aluminumMat);
    turretBase.position.set(0, 0.78, -0.15);
    robot.add(turretBase);

    const lidarHead = new THREE.Group();
    lidarHead.position.set(0, 0.93, -0.15);
    lidarHead.add(
      new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.15, 24), darkMetalMat),
      new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.04, 24), cyanGlowMat)
    );
    robot.add(lidarHead);

    // 4. Rear Telemetry Mast
    const mastPole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.6, 12), aluminumMat);
    mastPole.position.set(-0.45, 0.98, -0.68);
    const mastBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), cyanGlowMat);
    mastBeacon.position.set(-0.45, 1.3, -0.68);
    robot.add(mastPole, mastBeacon);

    // 5. Front Capture-the-Flag Articulated Gripper
    const armPivot = new THREE.Group();
    armPivot.position.set(0, 0.52, 0.85);
    robot.add(armPivot);

    const armBeam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.11, 0.68), aluminumMat);
    armBeam.position.set(0, 0, 0.32);
    armPivot.add(armBeam);

    const wristBlock = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.11, 0.13), darkMetalMat);
    wristBlock.position.set(0, 0, 0.68);
    armPivot.add(wristBlock);

    const leftJaw = new THREE.Group();
    leftJaw.position.set(-0.18, 0, 0.74);
    const leftFinger = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.09, 0.38), cyanGlowMat);
    leftFinger.position.set(0, 0, 0.18);
    leftJaw.add(leftFinger);

    const rightJaw = new THREE.Group();
    rightJaw.position.set(0.18, 0, 0.74);
    const rightFinger = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.09, 0.38), cyanGlowMat);
    rightFinger.position.set(0, 0, 0.18);
    rightJaw.add(rightFinger);

    armPivot.add(leftJaw, rightJaw);

    // 6. Target Flag (Interactive Capture-the-Flag Objective)
    const flagGroup = new THREE.Group();
    flagGroup.position.set(0, 0, 1.5);
    const flagStand = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.07, 20), darkMetalMat);
    flagStand.position.y = 0.035;
    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.1, 12), aluminumMat);
    flagPole.position.y = 0.58;
    const flagCloth = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.3, 8, 4), flagMat);
    flagCloth.position.set(0.26, 0.96, 0);
    flagGroup.add(flagStand, flagPole, flagCloth);
    scene.add(flagGroup);

    // Playable State
    const keys = { forward: false, backward: false, left: false, right: false };
    let flagCaptured = false;
    let gripperOpen = false;
    let clockTime = 0;

    const updateStatus = (text) => {
      if (statusEl) statusEl.textContent = text;
    };

    const toggleCaptureFlag = () => {
      if (flagCaptured) {
        // Release flag at current world position in front of robot
        const worldPos = new THREE.Vector3(0, 0, 1.75);
        robot.localToWorld(worldPos);
        scene.add(flagGroup);
        flagGroup.position.set(worldPos.x, 0, worldPos.z);
        flagCaptured = false;
        gripperOpen = true;
        updateStatus("FLAG: RELEASED // DRIVE TO RE-CAPTURE");
        return;
      }

      // Check distance between robot gripper and flag
      const gripperWorld = new THREE.Vector3(0, 0, 1.55);
      robot.localToWorld(gripperWorld);
      const dist = gripperWorld.distanceTo(flagGroup.position);

      if (dist < 1.35) {
        robot.add(flagGroup);
        flagGroup.position.set(0, 0.14, 1.72);
        flagCaptured = true;
        gripperOpen = false;
        updateStatus("FLAG: CAPTURED! // DRIVE TO CARRY");
      } else {
        gripperOpen = !gripperOpen;
        updateStatus("MOVE CLOSER TO THE FLAG TO CAPTURE");
      }
    };

    const resetArena = () => {
      scene.add(flagGroup);
      flagGroup.position.set(0, 0, 1.5);
      flagGroup.rotation.set(0, 0, 0);
      robot.position.set(0, 0, -1.2);
      robot.rotation.set(0, 0, 0);
      flagCaptured = false;
      gripperOpen = false;
      updateStatus("FLAG: ON STAND // DRIVE TO FLAG & CAPTURE");
    };

    // Keyboard Controls (WASD / Arrows / Space)
    window.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "KeyW" || e.code === "ArrowUp") keys.forward = true;
      if (e.code === "KeyS" || e.code === "ArrowDown") keys.backward = true;
      if (e.code === "KeyA" || e.code === "ArrowLeft") keys.left = true;
      if (e.code === "KeyD" || e.code === "ArrowRight") keys.right = true;
      if (e.code === "Space" && container.getBoundingClientRect().top < window.innerHeight && container.getBoundingClientRect().bottom > 0) {
        e.preventDefault();
        toggleCaptureFlag();
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.code === "KeyW" || e.code === "ArrowUp") keys.forward = false;
      if (e.code === "KeyS" || e.code === "ArrowDown") keys.backward = false;
      if (e.code === "KeyA" || e.code === "ArrowLeft") keys.left = false;
      if (e.code === "KeyD" || e.code === "ArrowRight") keys.right = false;
    });

    // On-screen D-pad Controls
    document.querySelectorAll("[data-drive]").forEach((btn) => {
      const dir = btn.getAttribute("data-drive");
      const start = (e) => {
        e.preventDefault();
        keys[dir] = true;
        controls.autoRotate = false;
        if (btnAutoRotate) btnAutoRotate.classList.remove("active");
      };
      const stop = () => {
        keys[dir] = false;
      };
      btn.addEventListener("mousedown", start);
      btn.addEventListener("touchstart", start, { passive: false });
      btn.addEventListener("mouseup", stop);
      btn.addEventListener("mouseleave", stop);
      btn.addEventListener("touchend", stop);
    });

    // Toolbar Buttons
    const btnAutoRotate = document.getElementById("btn-3d-rotate");
    const btnGripper = document.getElementById("btn-3d-gripper");
    const btnReset = document.getElementById("btn-3d-reset");
    const presetButtons = document.querySelectorAll("[data-3d-view]");

    if (btnAutoRotate) {
      btnAutoRotate.addEventListener("click", () => {
        controls.autoRotate = !controls.autoRotate;
        btnAutoRotate.classList.toggle("active", controls.autoRotate);
      });
    }

    if (btnGripper) {
      btnGripper.addEventListener("click", toggleCaptureFlag);
    }

    if (btnReset) {
      btnReset.addEventListener("click", resetArena);
    }

    presetButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.getAttribute("data-3d-view");
        if (view === "iso") camera.position.set(4.6, 3.3, 5.2);
        if (view === "front") camera.position.set(0, 1.6, 5.0);
        if (view === "top") camera.position.set(0.01, 6.8, 0.01);
        controls.target.set(robot.position.x, 0.55, robot.position.z);
        controls.update();
      });
    });

    // Resize Handler
    window.addEventListener("resize", () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      clockTime += 0.025;

      // Drive Physics
      const moveSpeed = 0.065;
      const turnSpeed = 0.045;
      let moving = 0;

      if (keys.left) robot.rotation.y += turnSpeed;
      if (keys.right) robot.rotation.y -= turnSpeed;
      if (keys.forward) moving += 1;
      if (keys.backward) moving -= 1;

      if (moving !== 0) {
        robot.position.x += Math.sin(robot.rotation.y) * moveSpeed * moving;
        robot.position.z += Math.cos(robot.rotation.y) * moveSpeed * moving;
        robot.position.x = Math.max(-4.5, Math.min(4.5, robot.position.x));
        robot.position.z = Math.max(-4.5, Math.min(4.5, robot.position.z));
        wheels.forEach((w) => {
          w.rotation.x += 0.14 * moving;
        });
      }

      // Spin 360° LiDAR turret
      lidarHead.rotation.y += 0.05;

      // Subtle flag cloth wave
      flagCloth.rotation.y = Math.sin(clockTime * 2.2) * 0.14;

      // Gripper Jaw & Arm Animation
      const targetJawAngle = flagCaptured ? 0.02 : gripperOpen ? 0.34 : 0.08;
      const targetArmLift = flagCaptured ? -0.16 : 0.0;
      leftJaw.rotation.y += (targetJawAngle - leftJaw.rotation.y) * 0.12;
      rightJaw.rotation.y += (-targetJawAngle - rightJaw.rotation.y) * 0.12;
      armPivot.rotation.x += (targetArmLift - armPivot.rotation.x) * 0.1;

      controls.update();
      renderer.render(scene, camera);
    };

    if (fallback) fallback.hidden = true;
    animate();
  } catch (err) {
    if (fallback) fallback.hidden = false;
  }
})();
