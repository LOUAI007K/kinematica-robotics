/**
 * KINEMATICA — Editable Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update team members, institutional affiliation, projects,
 * gallery items, and official contact links.
 *
 * NOTE: Entries marked with "[PLACEHOLDER]" are unverified templates and must
 * be replaced with actual team data.
 */

window.KINEMATICA_DATA = {
  teamMeta: {
    name: "KINEMATICA",
    tagline: "Engineering Motion. Building Intelligence.",
    institution: "École Supérieure en Informatique (ESI-SBA) — Sidi-Bel-Abbès, Algeria",
    shortBio:
      "An interdisciplinary engineering team exploring the intersection of robotics, intelligent systems, software, and mechanical innovation."
  },

  /**
   * TEAM MEMBERS
   */
  teamMembers: [
    {
      name: "Bouchiba Ahmed Aimen",
      role: "Electronics & Mechanics",
      academicBackground: "1CS — École Supérieure en Informatique (ESI-SBA)",
      specialties: [
        "Microcontrollers Programming",
        "Basic Reinforcement Learning",
        "Electronics",
        "Mechanics"
      ],
      bio: "1CS student at ESI-SBA focusing on electronics, mechanical design, microcontroller programming, and basic reinforcement learning.",
      photo: "assets/images/team/member-placeholder.svg",
      github: "https://github.com/ahmedbou99",
      linkedin: "https://www.linkedin.com/in/ahmed-bouchiba-723a0541b"
    },
    {
      name: "Kechiche Louai",
      role: "Software Engineering, Electronics, ML & VR",
      academicBackground: "2CP — École Supérieure en Informatique (ESI-SBA)",
      specialties: [
        "Software Engineering",
        "Electronics",
        "Machine Learning",
        "Virtual Reality (VR)"
      ],
      bio: "2CP student at ESI-SBA working across software engineering, electronics, machine learning, and virtual reality systems.",
      photo: "assets/images/team/member-placeholder.svg",
      github: "https://github.com/LOUAI007K",
      linkedin: "https://www.linkedin.com/in/louai-kechiche-667a17414"
    }
  ],

  /**
   * ENGINEERING EXPERTISE (Editable Capability Categories)
   */
  expertiseDomains: [
    {
      id: "01",
      title: "Robotics & Autonomous Systems",
      summary: "End-to-end robotic system integration from kinematic modeling to autonomous navigation.",
      capabilities: [
        "Robot architecture",
        "Motion planning",
        "Autonomous navigation",
        "Robot simulation"
      ]
    },
    {
      id: "02",
      title: "Artificial Intelligence",
      summary: "Perception and intelligent decision pipelines for dynamic environments.",
      capabilities: [
        "Machine learning",
        "Deep learning",
        "Intelligent decision-making",
        "Computer vision"
      ]
    },
    {
      id: "03",
      title: "Embedded Systems",
      summary: "Deterministic low-level firmware interfacing directly with actuators and sensor arrays.",
      capabilities: [
        "Microcontrollers",
        "ESP32",
        "Arduino",
        "Real-time systems",
        "Sensor integration"
      ]
    },
    {
      id: "04",
      title: "Software Engineering",
      summary: "Modular, maintainable codebases connecting high-level strategy with hardware control.",
      capabilities: [
        "Python",
        "C++",
        "C",
        "Software architecture",
        "System integration"
      ]
    },
    {
      id: "05",
      title: "Electronics & Hardware",
      summary: "Reliable power distribution, custom interfacing boards, and precision motor actuation.",
      capabilities: [
        "Circuit design",
        "PCB development",
        "Sensors and actuators",
        "Motor drivers"
      ]
    },
    {
      id: "06",
      title: "Mechanical Engineering",
      summary: "Compact, serviceable chassis structures and task-specific mechanical assemblies.",
      capabilities: [
        "CAD design",
        "Mechanical structures",
        "Motion mechanisms",
        "Prototyping"
      ]
    }
  ],

  /**
   * PROJECTS
   * Add new projects to this array as they are initiated or completed.
   */
  projects: [
    {
      name: "Autonomous Capture-the-Flag Robot Platform",
      category: "Autonomous Robotics",
      status: "In Development",
      featured: true,
      description:
        "An autonomous mobile robot platform engineered for Capture-the-Flag navigation and flag retrieval, combining 4-wheel drive kinematics, 360-degree scanning perception, a front dual-jaw flag gripper, and embedded real-time control.",
      technologies: ["CAD Prototyping", "Embedded C/C++", "Python", "Sensor Integration", "Autonomous Control"],
      image: "assets/images/projects/robot-placeholder.svg",
      imageAlt: "Technical schematic for KINEMATICA Capture-the-Flag autonomous robot",
      github: ""
    },
    {
      name: "Quadruped Robot (Spider-Like Animatronics)",
      category: "Animatronics",
      status: "Completed",
      featured: false,
      description:
        "A spider-like quadruped robot controlled via a web dashboard through MQTT, built using ESP32-CAM and Arduino.",
      technologies: ["ESP32-CAM", "Arduino", "MQTT", "Web Dashboard"],
      image: "assets/images/gallery/lab-placeholder.svg",
      imageAlt: "Quadruped spider-like robot controlled via MQTT web dashboard",
      github: "https://github.com/ahmedbou99/Quadruped-robot-spider-UVO-0-name-to-be-changed-"
    }
  ],

  /**
   * 3D ROBOT ARCHITECTURE HIGHLIGHTS (Capture-the-Flag Platform)
   */
  robotSpecs: {
    subsystems: [
      {
        code: "SYS-01",
        title: "4WD Mobile Chassis",
        detail: "Low-center-of-gravity structural frame with independent motor hubs for agile field maneuvering."
      },
      {
        code: "SYS-02",
        title: "Dual-Jaw Flag Gripper",
        detail: "Front-mounted articulated capture mechanism designed to secure and transport a target flag."
      },
      {
        code: "SYS-03",
        title: "360° Perception Turret",
        detail: "Top-mounted scanning mast for obstacle detection, localization, and target approach."
      },
      {
        code: "SYS-04",
        title: "Flag Carrier & Beacon",
        detail: "Integrated rear mast and visual status indicator for captured-flag telemetry."
      }
    ]
  },

  /**
   * GALLERY ITEMS
   * Replace placeholder SVGs with real team/lab photos in assets/images/gallery/.
   */
  gallery: [
    {
      src: "assets/images/projects/robot-placeholder.svg",
      category: "Robotics Development",
      title: "[PLACEHOLDER: Chassis & Kinematics]",
      caption: "Placeholder — Replace with CAD render or physical chassis assembly photograph."
    },
    {
      src: "assets/images/gallery/lab-placeholder.svg",
      category: "Laboratory Work",
      title: "[PLACEHOLDER: System Integration]",
      caption: "Placeholder — Replace with team laboratory or workbench session photograph."
    },
    {
      src: "assets/images/projects/robot-placeholder.svg",
      category: "Electronics",
      title: "[PLACEHOLDER: PCB & Wiring]",
      caption: "Placeholder — Replace with electronics bench, microcontroller, or PCB testing photo."
    },
    {
      src: "assets/images/gallery/lab-placeholder.svg",
      category: "Programming",
      title: "[PLACEHOLDER: Autonomous Software]",
      caption: "Placeholder — Replace with simulation, vision pipeline, or code review photo."
    },
    {
      src: "assets/images/projects/robot-placeholder.svg",
      category: "Robot Testing",
      title: "[PLACEHOLDER: Field & Gripper Trials]",
      caption: "Placeholder — Replace with motion calibration or flag-capture test photo."
    },
    {
      src: "assets/images/gallery/lab-placeholder.svg",
      category: "Team Activities",
      title: "[PLACEHOLDER: Engineering Workshop]",
      caption: "Placeholder — Replace with KINEMATICA team collaboration photograph."
    }
  ],

  /**
   * CONTACT INFORMATION
   * Update email, institution, and location when available.
   */
  contact: {
    email: "",
    institution: "École Supérieure en Informatique (ESI-SBA)",
    location: "Sidi-Bel-Abbès, Algeria"
  }
};
