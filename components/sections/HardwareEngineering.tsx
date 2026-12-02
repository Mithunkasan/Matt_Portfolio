"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { FadeIn } from "../animations/FadeIn";
import { AccordionRevealCard } from "../animations/CardAnimations";
import {
  Cpu,
  Wifi,
  Bot,
  Plane,
  Zap,
  Layers,
  Activity,
  Boxes,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Compass,
  Radio,
  ChevronDown,
} from "lucide-react";

export interface HardwareCapabilityItem {
  id: string;
  stepNumber: string;
  category: "embedded-iot" | "robotics-drones" | "circuits-vlsi" | "simulation-twin";
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ReactNode;
  image: string;
  description: string;
  deliverables: string[];
  techTags: string[];
}

export const hardwareCapabilities: HardwareCapabilityItem[] = [
  {
    id: "embedded-systems-iot",
    stepNumber: "01",
    category: "embedded-iot",
    title: "Embedded Systems & IoT",
    subtitle: "Domain 01 · Connected Edge Intelligence",
    badge: "Embedded Architecture",
    icon: <Cpu className="w-4 h-4 text-blue-600" />,
    image: "/IoT Development.jpeg",
    description:
      "We develop embedded solutions that connect physical devices with intelligent software and network technologies.",
    deliverables: [
      "Embedded system design & firmware",
      "Microcontroller-based applications",
      "Sensor integration & telemetry",
      "Real-time monitoring & control",
      "Hardware-software system integration",
      "Connected device solutions",
    ],
    techTags: ["Microcontrollers", "Embedded C/C++", "Sensors", "Edge Firmware", "Real-Time Control"],
  },
  {
    id: "internet-of-things",
    stepNumber: "02",
    category: "embedded-iot",
    title: "Internet of Things (IoT)",
    subtitle: "Domain 02 · Smart Networked Ecosystems",
    badge: "Connected Systems",
    icon: <Wifi className="w-4 h-4 text-emerald-600" />,
    image: "/IoT-img.jpeg",
    description:
      "We build connected technologies that enable devices to communicate, exchange data, and automate systems over networks.",
    deliverables: [
      "Connected device engineering",
      "Smart wireless telemetry",
      "Sensor-based automation & gateways",
      "Remote monitoring & dashboards",
      "IoT prototypes & edge networks",
      "Cloud telemetry pipelines",
    ],
    techTags: ["IoT Telemetry", "Wireless Comms", "Remote Monitoring", "Smart Automation", "Edge Gateways"],
  },
  {
    id: "robotics-engineering",
    stepNumber: "03",
    category: "robotics-drones",
    title: "Robotics Engineering",
    subtitle: "Domain 03 · Mechatronics & Motion Control",
    badge: "Automation & Robotics",
    icon: <Bot className="w-4 h-4 text-indigo-600" />,
    image: "/roboticsicon.jpeg",
    description:
      "We explore robotics technologies by integrating mechatronics, embedded programming, sensor fusion, and automation.",
    deliverables: [
      "Robotic control & kinematics",
      "Sensor fusion & perception",
      "Precision motion control systems",
      "Embedded robot programming",
      "Mechatronic prototyping",
      "Industrial automation concepts",
    ],
    techTags: ["Robot Control", "Motion Control", "Mechatronics", "Sensor Fusion", "Kinematics"],
  },
  {
    id: "drone-technologies",
    stepNumber: "04",
    category: "robotics-drones",
    title: "Drone Technologies",
    subtitle: "Domain 04 · Aerial Robotics & Autonomy",
    badge: "Intelligent UAVs",
    icon: <Plane className="w-4 h-4 text-cyan-600" />,
    image: "/roboticsicon.jpeg",
    description:
      "We engineer drone technologies and intelligent aerial systems, flight control architectures, and sensor integrations.",
    deliverables: [
      "UAV avionics & architecture",
      "Autonomous flight control systems",
      "Telemetry & payload interfacing",
      "Aerial monitoring & tracking",
      "Drone firmware & navigation",
      "Mission control telemetry",
    ],
    techTags: ["UAV Fundamentals", "Flight Control", "Aerial Monitoring", "Telemetry", "Avionics"],
  },
  {
    id: "basic-electronics",
    stepNumber: "05",
    category: "circuits-vlsi",
    title: "Basic Electronics & Circuit Design",
    subtitle: "Domain 05 · Physical Hardware Foundation",
    badge: "Electronics & PCB",
    icon: <Zap className="w-4 h-4 text-amber-600" />,
    image: "/VLSI_img.jpeg",
    description:
      "We design robust hardware foundations through schematic design, PCB layout, signal probing, and rapid prototyping.",
    deliverables: [
      "Analog & digital circuit design",
      "Schematic capture & PCB layout",
      "Sensor & actuator interfacing",
      "Hardware prototyping & testing",
      "Power & signal integrity analysis",
      "Component bench testing",
    ],
    techTags: ["Analog & Digital", "Circuit Design", "Hardware Prototyping", "Actuator Interfacing", "Testing & Probing"],
  },
  {
    id: "vlsi-engineering",
    stepNumber: "06",
    category: "circuits-vlsi",
    title: "VLSI — Very Large Scale Integration",
    subtitle: "Domain 06 · Semiconductor & RTL Architecture",
    badge: "VLSI & Silicon",
    icon: <Layers className="w-4 h-4 text-purple-600" />,
    image: "/VLSI_img.jpeg",
    description:
      "We explore VLSI concepts and digital silicon design, focusing on integrated circuits, RTL architecture, and semiconductor technologies.",
    deliverables: [
      "Digital logic & RTL architecture",
      "Verilog / VHDL design & synthesis",
      "Integrated circuit (IC) fundamentals",
      "Timing analysis & verification",
      "FPGA simulation & testbenches",
      "Digital circuit verification",
    ],
    techTags: ["Digital Logic", "RTL Design", "Integrated Circuits", "Verilog / VHDL", "Circuit Simulation"],
  },
  {
    id: "matlab-simulation",
    stepNumber: "07",
    category: "simulation-twin",
    title: "MATLAB Simulation & Modeling",
    subtitle: "Domain 07 · Dynamic Systems & Numerical Verification",
    badge: "Mathematical Modeling",
    icon: <Activity className="w-4 h-4 text-blue-600" />,
    image: "/data-analaytics2.jpg",
    description:
      "We use MATLAB & Simulink modeling to study engineering systems, verify algorithms, and evaluate dynamic performance.",
    deliverables: [
      "Mathematical system modeling",
      "Simulink dynamic simulations",
      "Digital signal processing & filters",
      "Control algorithm simulation",
      "Numerical performance verification",
      "Engineering data analysis",
    ],
    techTags: ["MATLAB / Simulink", "System Modeling", "Algorithm Simulation", "Signal Processing", "Numerical Analysis"],
  },
  {
    id: "digital-twin",
    stepNumber: "08",
    category: "simulation-twin",
    title: "Digital Twin Technology",
    subtitle: "Domain 08 · Cyber-Physical State Mirroring",
    badge: "Cyber-Physical Systems",
    icon: <Boxes className="w-4 h-4 text-cyan-600" />,
    image: "/data-analaytics.jpg",
    description:
      "We engineer Digital Twin solutions creating virtual replicas of physical systems for real-time monitoring, simulation, and optimization.",
    deliverables: [
      "Cyber-physical digital modeling",
      "Real-time telemetry integration",
      "Virtual system visualization",
      "Predictive performance analytics",
      "State monitoring & diagnostics",
      "Operational twin simulations",
    ],
    techTags: ["Digital Twin", "Real-Time Monitoring", "Virtual Representation", "System Visualization", "Performance Optimization"],
  },
];

const engineeringApproach = [
  {
    step: "01",
    title: "Concept & Research",
    description: "Understanding engineering requirements, identifying technical challenges, and defining the solution architecture.",
    icon: <Compass className="w-4 h-4 text-[#2e5994]" />,
  },
  {
    step: "02",
    title: "Design & Development",
    description: "Designing hardware systems, electronic circuits, embedded applications, and connected devices.",
    icon: <Radio className="w-4 h-4 text-[#2e5994]" />,
  },
  {
    step: "03",
    title: "Simulation & Prototyping",
    description: "Testing engineering concepts through simulation, modeling, and hardware prototyping.",
    icon: <Activity className="w-4 h-4 text-[#2e5994]" />,
  },
  {
    step: "04",
    title: "Integration & Testing",
    description: "Integrating hardware, software, sensors, and communication technologies while evaluating system functionality.",
    icon: <Layers className="w-4 h-4 text-[#2e5994]" />,
  },
  {
    step: "05",
    title: "Optimization & Innovation",
    description: "Improving system performance, reliability, and functionality through continuous engineering development.",
    icon: <Sparkles className="w-4 h-4 text-[#2e5994]" />,
  },
];

const filterCategories = [
  { id: "all", label: "All Hardware Domains" },
  { id: "embedded-iot", label: "Embedded Systems & IoT" },
  { id: "robotics-drones", label: "Robotics & Drone Tech" },
  { id: "circuits-vlsi", label: "Electronics & VLSI" },
  { id: "simulation-twin", label: "Simulation & Digital Twin" },
];

export function HardwareEngineering() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCardExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredCapabilities = useMemo(() => {
    if (activeCategory === "all") return hardwareCapabilities;
    return hardwareCapabilities.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleInquireDomain = (title: string) => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const briefInput = document.getElementById("brief") as HTMLTextAreaElement | null;
      if (briefInput) {
        briefInput.value = `I would like to inquire about Hardware Engineering consulting for: "${title}". Please provide specifications on prototypes, component architecture, and deployment feasibility.`;
        briefInput.focus();
      }
    }
  };

  return (
    <section
      id="hardware-engineering"
      className="py-20 sm:py-24 bg-[#fafcfd] text-[#061e43] border-b border-[#061e43]/10 relative z-10 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-blue-500/[0.03] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-cyan-500/[0.03] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* ========================================================================= */}
        {/* SECTION HEADER                                                            */}
        {/* ========================================================================= */}
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-14 sm:mb-16">
          <FadeIn direction="up">
            <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-bold text-[#061e43] tracking-tight leading-snug">
              Hardware Engineering, Embedded Systems & IoT
            </h2>
          </FadeIn>

          <FadeIn direction="up" delay={0.15}>
            <p className="text-sm sm:text-base font-semibold text-[#2e5994] tracking-wide">
              Connecting Hardware, Intelligence & Innovation.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <p className="text-xs sm:text-sm md:text-base text-[#061e43]/75 leading-relaxed font-medium max-w-3xl mx-auto">
              At <strong className="font-bold text-[#061e43]">Matt AI Solutions</strong>, our Hardware Engineering
              team focuses on developing intelligent hardware solutions by combining embedded systems,
              Internet of Things (IoT), electronics, robotics, simulation technologies, and digital engineering.
              We explore the integration of hardware and software to design connected systems, develop intelligent
              prototypes, simulate real-world engineering environments, and build innovative technology solutions.
            </p>
          </FadeIn>
        </div>

        {/* ========================================================================= */}
        {/* DOMAIN FILTER TABS                                                        */}
        {/* ========================================================================= */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-bold transition-all duration-150 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#061e43] text-white shadow-xs"
                  : "bg-white text-[#061e43]/70 border border-[#061e43]/15 hover:border-[#061e43]/40 hover:text-[#061e43]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* ========================================================================= */}
        {/* CAPABILITIES GRID (8 DOMAINS)                                             */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCapabilities.map((item, idx) => {
            const isExpanded = !!expandedCards[item.id];
            const visibleDeliverables = isExpanded ? item.deliverables : item.deliverables.slice(0, 3);
            const remainingCount = item.deliverables.length - 3;

            return (
              <AccordionRevealCard key={item.id} index={idx} className="h-full">
                <div className="group bg-white rounded-2xl border border-[#061e43]/12 hover:border-[#061e43]/30 hover:shadow-lg transition-all duration-300 flex flex-col h-full overflow-hidden shadow-2xs">
                  {/* Visual Image Header (Optimized Aspect Ratio) */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-100 border-b border-[#061e43]/10">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      loading="lazy"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061e43]/80 via-[#061e43]/30 to-transparent opacity-65 group-hover:opacity-80 transition-opacity duration-300" />

                    {/* Icon Emblem floating at bottom-left of image */}
                    <div className="absolute bottom-2.5 left-2.5 z-10 w-7.5 h-7.5 rounded-lg bg-white/95 backdrop-blur-md border border-[#061e43]/15 flex items-center justify-center shadow-md">
                      {item.icon}
                    </div>
                  </div>

                  {/* Card Content Body (Compact Padding & Balanced Spacing) */}
                  <div className="p-4 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[9.5px] font-sans font-bold text-[#2e5994] uppercase tracking-wider block mb-1">
                        {item.subtitle}
                      </span>
                      <h3 className="text-[15px] font-bold text-[#061e43] group-hover:text-[#2e5994] transition-colors duration-200 leading-snug mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#061e43]/75 leading-relaxed font-medium mb-3 line-clamp-2">
                        {item.description}
                      </p>

                      {/* Deliverables List (Concise & Expandable) */}
                      <div className="mb-3 bg-[#061e43]/[0.025] rounded-xl p-2.5 border border-[#061e43]/8">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[8.5px] font-sans uppercase tracking-wider text-[#061e43]/60 font-bold">
                            Core Capabilities:
                          </span>
                          {remainingCount > 0 && (
                            <button
                              type="button"
                              onClick={() => toggleCardExpand(item.id)}
                              className="text-[9px] font-bold text-[#2e5994] hover:text-[#061e43] transition-colors flex items-center gap-0.5 cursor-pointer py-0.5 px-1 rounded hover:bg-[#061e43]/5"
                              aria-expanded={isExpanded}
                            >
                              <span>{isExpanded ? "Less" : `+${remainingCount} more`}</span>
                              <ChevronDown
                                size={10}
                                className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                              />
                            </button>
                          )}
                        </div>
                        <ul className="space-y-1 text-xs text-[#061e43]/85 font-medium">
                          {visibleDeliverables.map((d, i) => (
                            <li key={i} className="flex items-start gap-1.5 leading-snug">
                              <CheckCircle2 size={11} className="text-[#2e5994] mt-0.5 shrink-0" />
                              <span className="text-[10.5px] truncate">{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Card Footer: Tech Tags & CTA Button */}
                    <div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.techTags.slice(0, 3).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[8.5px] font-sans font-bold bg-[#061e43]/5 text-[#061e43]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleInquireDomain(item.title)}
                        className="w-full py-2 px-3 rounded-xl text-xs font-bold font-sans transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer bg-[#061e43] hover:bg-[#0d2a58] text-white shadow-xs group/btn active:scale-[0.98]"
                      >
                        <span>Consult on Domain</span>
                        <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </AccordionRevealCard>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* OUR ENGINEERING APPROACH (5 PROGRESSIVE PILLARS)                          */}
        {/* ========================================================================= */}
        <div className="mt-20 pt-16 border-t border-[#061e43]/10">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <FadeIn direction="up">
              <h3 className="text-xl sm:text-2xl font-bold text-[#061e43] tracking-tight">
                Our Engineering Approach
              </h3>
            </FadeIn>
            <FadeIn direction="up" delay={0.15}>
              <p className="text-xs sm:text-sm text-[#061e43]/75 font-medium">
                From initial conceptualization to physical integration, our 5-phase engineering lifecycle ensures rigorous testing, functional verification, and continuous innovation.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {engineeringApproach.map((phase, idx) => (
              <FadeIn key={phase.step} direction="up" delay={idx * 0.08} className="h-full">
                <div className="h-full p-5 rounded-2xl bg-white border border-[#061e43]/10 hover:border-[#061e43]/30 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
                  <div className="space-y-3">
                    <div className="w-9 h-9 rounded-xl bg-[#061e43]/5 border border-[#061e43]/10 flex items-center justify-center text-[#061e43] group-hover:bg-[#061e43] group-hover:text-white transition-colors mb-2">
                      {phase.icon}
                    </div>

                    <h4 className="text-sm font-bold text-[#061e43] leading-snug">
                      {phase.title}
                    </h4>

                    <p className="text-xs text-[#061e43]/70 leading-relaxed font-medium">
                      {phase.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* OUR COMMITMENT STATEMENT & BANNER                                         */}
        {/* ========================================================================= */}
        <FadeIn direction="up" delay={0.2} className="mt-16">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#030f23] via-[#061e43] to-[#0a2754] text-white p-8 sm:p-12 overflow-hidden shadow-xl border border-white/10">
            {/* Subtle Matrix Lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight leading-snug">
                Engineering the Connection Between the Physical and Digital Worlds.
              </h4>

              <p className="text-xs sm:text-sm md:text-base text-slate-200 font-medium leading-relaxed max-w-3xl mx-auto">
                We believe the future of technology lies in connecting the physical and digital worlds.
                Through embedded engineering, IoT, robotics, electronics, simulation, and digital twin
                technologies, our team works towards building intelligent systems that address real-world
                engineering challenges.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handleInquireDomain("Physical-to-Digital Systems Integration")}
                  className="px-6 py-3 rounded-full bg-white text-[#061e43] font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
                >
                  Consult Hardware Engineering Team
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all backdrop-blur-sm cursor-pointer"
                >
                  Explore VLSI & Hardware Projects
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default HardwareEngineering;

