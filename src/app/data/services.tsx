import React from 'react';
import { 
  MonitorSmartphone, 
  Wifi, 
  Cpu, 
  Headset, 
  HardDrive,
  Wrench,
  ShieldCheck,
  Printer
} from 'lucide-react';

export const services = [
  {
    slug: "os-software",
    title: "Operating Systems & Software",
    description: "Installation, upgrades, and troubleshooting for Windows, macOS, and Linux.",
    icon: <MonitorSmartphone className="w-8 h-8 text-emerald-500" />,
    color: "bg-emerald-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1758780690553-8bc703fabca6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMG9wZXJhdGluZyUyMHN5c3RlbSUyMGxhcHRvcHxlbnwxfHx8fDE3NzUxMjM2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "Our Operating Systems & Software service provides comprehensive support for all your basic and advanced software needs. Whether you are dealing with a sluggish computer, need to upgrade to the latest OS version, or are facing complex software conflicts, our certified technicians have you covered. We ensure your system is optimized, secure, and completely tailored to your workflow.",
    features: [
      "Clean installation of Windows, macOS, or Linux",
      "Software conflict resolution and debugging",
      "System optimization and performance tuning",
      "Virus, malware, and spyware removal",
      "Driver updates and hardware compatibility checks"
    ]
  },
  {
    slug: "remote-support",
    title: "24/7 Remote Tech Support",
    description: "Immediate screen-share assistance for software, email, and performance issues.",
    icon: <Headset className="w-8 h-8 text-indigo-500" />,
    color: "bg-indigo-50",
    popular: true,
    image: "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW1vdGUlMjB0ZWNoJTIwc3VwcG9ydCUyMGNhbGwlMjBjZW50ZXJ8ZW58MXx8fHwxNzc1MTIzNjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "Get instant, secure IT assistance without leaving your desk. Our 24/7 Remote Tech Support allows our experts to access your device virtually (with your explicit permission) to diagnose and fix problems in real-time. It's the fastest way to resolve email glitches, slow performance, printer issues, and configuration errors.",
    features: [
      "Secure, encrypted screen-sharing sessions",
      "Immediate response—no waiting for an on-site visit",
      "Email and application configuration",
      "Remote virus scans and removal",
      "Guided software tutorials and walk-throughs"
    ]
  },
  {
    slug: "hardware-repair",
    title: "Hardware Diagnostics & Repair",
    description: "Motherboard fixes, screen replacements, RAM upgrades, and deep physical repairs.",
    icon: <Cpu className="w-8 h-8 text-rose-500" />,
    color: "bg-rose-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1672165407773-20262ff6ab13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3RoZXJib2FyZCUyMGNvbXB1dGVyJTIwcmVwYWlyfGVufDF8fHx8MTc3NTEyMzY2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "When physical components fail, you need precise, expert hands. Our Hardware Diagnostics & Repair team handles everything from broken laptop screens to complex motherboard soldering. We use high-quality replacement parts to ensure your device runs like new, extending its lifespan and saving you the cost of a full replacement.",
    features: [
      "Laptop screen and keyboard replacements",
      "Motherboard component-level repairs",
      "RAM and Storage (SSD/HDD) upgrades",
      "Battery replacements and power port fixes",
      "Internal dust cleaning and thermal paste reapplication"
    ]
  },
  {
    slug: "network-wifi",
    title: "Network & Wi-Fi Solutions",
    description: "Router setup, dead-zone elimination, cable management, and network security.",
    icon: <Wifi className="w-8 h-8 text-amber-500" />,
    color: "bg-amber-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1750710583720-8b3bdd0f658a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWZpJTIwcm91dGVyJTIwbmV0d29yayUyMGNhYmxlc3xlbnwxfHx8fDE3NzUxMjM2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "A reliable connection is the backbone of modern work. If you're experiencing dropped connections, slow internet speeds, or Wi-Fi dead zones, our Network Solutions will fix it. We design, configure, and secure home and office networks to provide seamless, lightning-fast connectivity for all your devices.",
    features: [
      "Router and modem installation and configuration",
      "Mesh Wi-Fi network setup for full-home coverage",
      "Network security and firewall configuration",
      "Ethernet cable running and management",
      "IoT device connectivity troubleshooting"
    ]
  },
  {
    slug: "data-recovery",
    title: "Data Recovery & Backup",
    description: "Secure retrieval of lost files, and automated cloud or local backup setup.",
    icon: <HardDrive className="w-8 h-8 text-sky-500" />,
    color: "bg-sky-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1484662020986-75935d2ebc66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwcmVjb3ZlcnklMjBoYXJkJTIwZHJpdmUlMjBjbG91ZHxlbnwxfHx8fDE3NzUxMjM2NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "Your data is irreplaceable. Whether you've accidentally deleted important documents, suffered a hard drive failure, or been hit by ransomware, our Data Recovery experts use advanced techniques to retrieve your files. We also implement robust, automated backup solutions to ensure you never lose your data again.",
    features: [
      "Recovery from failing HDDs and SSDs",
      "Accidental deletion and formatted drive recovery",
      "Automated cloud backup solutions (Google Drive, OneDrive, etc.)",
      "Local NAS (Network Attached Storage) setup",
      "Secure data wiping and drive destruction"
    ]
  },
  {
    slug: "pc-installation-setup",
    title: "PC Build, Setup & Customization",
    description: "End-to-end new PC setup, custom hardware builds, and personalized workspace configuration.",
    icon: <Wrench className="w-8 h-8 text-purple-500" />,
    color: "bg-purple-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1651012998667-2c779fee76f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBwYyUyMGJ1aWxkJTIwd29ya3NwYWNlJTIwZGVza3xlbnwxfHx8fDE3NzUxMjM2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "Just bought a new PC or looking to build a custom rig from scratch? Our PC Build & Setup service handles everything from unboxing to the final customized desktop environment. We ensure all your hardware components are assembled perfectly, cables are managed cleanly, and your operating system and favorite software are configured exactly to your preferences.",
    features: [
      "Custom PC part assembly and pristine cable management",
      "Initial OS installation and user profile setup",
      "Peripherals connection (monitors, printers, docking stations)",
      "Bloatware removal and system optimization on pre-built PCs",
      "Personalized software, gaming, or workstation environment configuration"
    ]
  },
  {
    slug: "antivirus",
    title: "Antivirus Solutions",
    description: "Robust malware protection, deep system scans, and active threat removal.",
    icon: <ShieldCheck className="w-8 h-8 text-teal-500" />,
    color: "bg-teal-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1614064642578-7faacdc6336e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGFudGl2aXJ1cyUyMGhhY2tlciUyMHNlY3VyaXR5fGVufDF8fHx8MTc3NTEyMzY0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "Protect your personal and business devices from disruptive viruses and malware. Our Antivirus Solutions provide strong defense mechanisms against malicious software that slows down your system or compromises your files. We deploy top-tier antivirus software, conduct deep system scans to remove any existing threats, and optimize your system's performance to ensure a smooth and safe experience.",
    features: [
      "Installation and configuration of premium antivirus software",
      "Deep system scans to detect hidden malware, spyware, and rootkits",
      "Complete virus removal and infected file restoration",
      "Automatic scan scheduling and active threat monitoring",
      "System cleanup to remove harmful browser extensions and adware"
    ]
  },
  {
    slug: "printer-installation",
    title: "Printer Installation & Configurations",
    description: "Seamless setup of local and network printers, scanner configuration, and connection troubleshooting.",
    icon: <Printer className="w-8 h-8 text-orange-500" />,
    color: "bg-orange-50",
    popular: false,
    image: "https://images.unsplash.com/photo-1514539922949-a534fb80aa46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBwcmludGVyJTIwcGFwZXJ8ZW58MXx8fHwxNzc1MTIzNjYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    longDescription: "Struggling with getting your new printer to work or dealing with annoying 'printer offline' errors? We handle complete printer installation and configuration for both home and office environments. From connecting via Wi-Fi to setting up network scanning, we ensure your devices communicate seamlessly with your computers, tablets, and mobile phones.",
    features: [
      "Wired and wireless (Wi-Fi) printer installation",
      "Network printer sharing across multiple devices",
      "Scanner software installation and configuration",
      "Troubleshooting 'Printer Offline' and spooler errors",
      "Driver updates and firmware installations"
    ]
  }
];