// Source-pinned implementation snapshot; update after verifying kernel CI.
window.SNAROS_DATA = {
  "projectMeta": {
    "repository": "https://github.com/narsimhavenky05/snarOS_operating_system",
    "revision": "dbae3d48138021ca836ecb46dd3b565bf31a8e98",
    "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305",
    "checkpoint": "2 Jan 2027",
    "latestPhase": 100,
    "notice": "100 numbered phases across 17 historical i686 and 83 x86-64 milestones. Phase 62.1 adds verification to Phase 62. Counts describe development history, not production readiness. Phases 1–15 are reconstructed from commits."
  },
  "tracks": [
    {
      "id": "boot",
      "label": "Boot & CPU"
    },
    {
      "id": "io",
      "label": "Input & platform"
    },
    {
      "id": "memory",
      "label": "Memory"
    },
    {
      "id": "sched",
      "label": "Scheduling & synchronization"
    },
    {
      "id": "audit",
      "label": "Engineering & migration"
    },
    {
      "id": "user",
      "label": "Userspace & processes"
    },
    {
      "id": "storage",
      "label": "Storage & filesystems"
    },
    {
      "id": "shell",
      "label": "Shell & scripting"
    },
    {
      "id": "ipc",
      "label": "Process communication"
    }
  ],
  "phases": [
    {
      "id": 1,
      "track": "boot",
      "title": "BIOS boot sector",
      "summary": "First bootable 512-byte sector",
      "items": [
        "NASM boot sector with boot signature",
        "BIOS disk read and boot-drive handling",
        "Transfer control to loaded kernel"
      ],
      "limitation": "Legacy BIOS only",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/283194e5a0b0c7740264feba98423c103ba61b65",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 2,
      "track": "boot",
      "title": "32-bit protected mode",
      "summary": "Transition from real mode to protected mode",
      "items": [
        "Define GDT and selectors",
        "Set CR0.PE and far jump",
        "Initialize segment registers and stack"
      ],
      "limitation": "Historical i686 execution model",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/283194e5a0b0c7740264feba98423c103ba61b65",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 3,
      "track": "boot",
      "title": "Freestanding C kernel",
      "summary": "Link and enter the first C kernel",
      "items": [
        "Assembly entry calls kernel_main",
        "ELF linker layout and raw binary",
        "Build bootable image with cross compiler"
      ],
      "limitation": "No userspace in baseline",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/283194e5a0b0c7740264feba98423c103ba61b65",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 4,
      "track": "io",
      "title": "Terminal & keyboard baseline",
      "summary": "First kernel interaction",
      "items": [
        "VGA text output",
        "Keyboard scan-code handling",
        "Terminal character input and display"
      ],
      "limitation": "Legacy VGA and keyboard",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/283194e5a0b0c7740264feba98423c103ba61b65",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 5,
      "track": "boot",
      "title": "Hardened boot foundation",
      "summary": "Improve boot and kernel initialization",
      "items": [
        "Harden disk loading and boot error paths",
        "Establish stable kernel entry",
        "Refine image build and foundation"
      ],
      "limitation": "Legacy boot path",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/7ce4802ceda5a70d90283e474ed3db9cb3246d73",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 6,
      "track": "io",
      "title": "Keyboard, VGA & editor",
      "summary": "Extend interactive text input",
      "items": [
        "Advanced keyboard handling",
        "VGA terminal improvements",
        "Multiline text editor"
      ],
      "limitation": "Legacy text-mode editor",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/58eecb8f688ecffb607b1ee12a0229cb0dc60c35",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 7,
      "track": "boot",
      "title": "IDT, exceptions & panic",
      "summary": "Establish fault handling",
      "items": [
        "Install interrupt descriptor table",
        "Handle CPU exceptions",
        "Report panic diagnostics"
      ],
      "limitation": "32-bit exception path",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f0722a645ff14272df40ea6856e27928efe980df",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 8,
      "track": "io",
      "title": "PIC & IRQ keyboard",
      "summary": "Interrupt-driven legacy input",
      "items": [
        "Configure PIC",
        "Route keyboard IRQ",
        "Handle and acknowledge interrupts"
      ],
      "limitation": "Legacy PIC; superseded by APIC",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/bcdd8def50faf543e150c7d9635f34a1a05c66e9",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 9,
      "track": "io",
      "title": "PIT system timer",
      "summary": "Introduce periodic timekeeping",
      "items": [
        "Configure PIT interrupts",
        "Maintain tick counter",
        "Implement tick-based deadlines"
      ],
      "limitation": "Legacy PIT",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8289700c89db4febd0c700b94d7268780d02bf06",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 10,
      "track": "memory",
      "title": "E820 & physical frames",
      "summary": "Discover usable memory and allocate frames",
      "items": [
        "Read E820 BIOS memory map",
        "Reserve occupied memory",
        "Allocate and release physical frames"
      ],
      "limitation": "32-bit BIOS memory map",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/0140d3949e79982d0fad54082c045aef80d93244",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 11,
      "track": "memory",
      "title": "32-bit paging",
      "summary": "Protect virtual memory",
      "items": [
        "Configure page tables",
        "Map virtual to physical addresses",
        "Enable paging and protection"
      ],
      "limitation": "Legacy 32-bit paging",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/174c417cd11eddb253b40310a59367dedd3f0b1d",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 12,
      "track": "memory",
      "title": "Kernel heap allocator",
      "summary": "Provide dynamic kernel allocation",
      "items": [
        "Allocate and release heap memory",
        "Track allocation ownership",
        "Use heap-backed editor"
      ],
      "limitation": "Historical i686 allocator",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/df8841886dcf74fc5822318e21dad7e8a5862373",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 13,
      "track": "sched",
      "title": "Guarded tasks & cooperative switching",
      "summary": "Introduce independent kernel execution contexts",
      "items": [
        "Set up task stacks and guards",
        "Save and restore task contexts",
        "Cooperative task switching"
      ],
      "limitation": "Kernel tasks only",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f6ba8b13f9873e8da95bdbb99726808bbdfe18d2",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 14,
      "track": "sched",
      "title": "Preemptive kernel scheduler",
      "summary": "Switch tasks using interrupts",
      "items": [
        "Interrupt-return context switch",
        "Timer-driven scheduling",
        "Maintain runnable task state"
      ],
      "limitation": "Historical single-CPU scheduler",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/988b31206f629009f3bbf524f22dc7ca92e1c3b9",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 15,
      "track": "sched",
      "title": "Synchronization & wait queues",
      "summary": "Coordinate kernel tasks",
      "items": [
        "Mutexes",
        "Semaphores",
        "Blocking and wait queues"
      ],
      "limitation": "Legacy single-CPU implementation",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/30260b99397ea3a62c1d6e63a64c028dac9e891b",
      "documentation": null,
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 16,
      "track": "audit",
      "title": "Foundation audit & CI",
      "summary": "Build reproducible validation",
      "items": [
        "Strict kernel audit and serial diagnostics",
        "Regression CI workflow",
        "Correct assembler toolchain selection"
      ],
      "limitation": "Historical audit, not rerun by current x86-64 suite",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/614ac25ce1690534f8075e337d130a1cf3abfb1b",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase16-foundation-audit.md",
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 17,
      "track": "audit",
      "title": "Architecture abstraction",
      "summary": "Prepare the migration to x86-64",
      "items": [
        "Separate architecture-dependent interfaces",
        "Refactor i686 reference foundation",
        "Prepare new architecture build structure"
      ],
      "limitation": "Archived i686 reference",
      "status": "historical",
      "stage": "i686 archive",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3c2b15dc75cfa3d855f4b7292cb7c94c6acf8586",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase17-architecture-abstraction.md",
      "verification": "Historical source record; the active x86-64 CI does not rerun this legacy architecture.",
      "ci": null
    },
    {
      "id": 18,
      "track": "boot",
      "title": "x86-64 UEFI boot",
      "summary": "Replace BIOS path with active 64-bit UEFI target",
      "items": [
        "UEFI loader loads ELF64 kernel",
        "GPT/EFI system partition image",
        "ExitBootServices and memory-map handoff",
        "GOP framebuffer information",
        "x86-64 becomes sole active architecture"
      ],
      "limitation": "OVMF/QEMU; not physical hardware qualification",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/68be169f77f63abd0e6d4e7390d0292be6c31e84",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase18-x86-64-uefi.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 19,
      "track": "boot",
      "title": "64-bit CPU & exception foundation",
      "summary": "Install native x86-64 fault handling",
      "items": [
        "GDT and TSS",
        "IST exception stacks",
        "256-vector IDT and interrupt stubs",
        "Serial panic diagnostics"
      ],
      "limitation": "Single boot processor",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/fae4d5e81e87060b2e1161cfc8638c1486ae9c98",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase19-x86-64-cpu-foundation.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 20,
      "track": "memory",
      "title": "UEFI physical frame allocator",
      "summary": "Manage physical memory from firmware descriptors",
      "items": [
        "Validate UEFI memory descriptors",
        "Bitmap frame allocator",
        "Reserve firmware and kernel ranges",
        "Allocation stress tests"
      ],
      "limitation": "Bounded by supported memory-map configuration",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/213812b4c2bfa46dd3d41adfaddb1d2a9ce48899",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase20-x86-64-physical-memory.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 21,
      "track": "memory",
      "title": "64-bit virtual memory",
      "summary": "Enable controlled address mappings",
      "items": [
        "Four-level page tables and CR3 activation",
        "Identity mappings with page permissions",
        "NX and supervisor protection",
        "Page-fault and rollback validation"
      ],
      "limitation": "No general-purpose demand paging",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/a941abe1c0cf3860fc28a7b5446e8cdba212ab3d",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase21-x86-64-virtual-memory.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 22,
      "track": "memory",
      "title": "64-bit kernel heap",
      "summary": "Grow heap using mapped physical pages",
      "items": [
        "Mapped backing frame allocation",
        "Heap growth and ownership tracking",
        "Release and rollback failure paths"
      ],
      "limitation": "Experimental kernel allocator",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/320c7e506b53ea061ca12dec94f9606ca4e14899",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase22-23-x86-64-heap-local-apic.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 23,
      "track": "io",
      "title": "Local APIC foundation",
      "summary": "Move interrupt handling toward modern x86",
      "items": [
        "Mask legacy PIC",
        "Initialize local APIC",
        "Self-IPI delivery and EOI"
      ],
      "limitation": "Single processor; no SMP",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/320c7e506b53ea061ca12dec94f9606ca4e14899",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase22-23-x86-64-heap-local-apic.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 24,
      "track": "io",
      "title": "ACPI & I/O APIC",
      "summary": "Discover and configure platform interrupt hardware",
      "items": [
        "Validate ACPI RSDP and XSDT",
        "Parse MADT and HPET tables",
        "Route keyboard IRQ1 through I/O APIC"
      ],
      "limitation": "Supported emulated platform only",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 25,
      "track": "io",
      "title": "HPET-calibrated APIC timer",
      "summary": "Use modern timer-driven ticks",
      "items": [
        "Discover HPET",
        "Calibrate local APIC timer",
        "Periodic ticks around 100 Hz"
      ],
      "limitation": "No real-hardware timing guarantees",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 26,
      "track": "sched",
      "title": "Guarded x86-64 kernel tasks",
      "summary": "Create 64-bit kernel execution contexts",
      "items": [
        "Allocate guarded kernel task stacks",
        "Save task context",
        "Switch via IRETQ"
      ],
      "limitation": "Kernel-mode tasks on one processor",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 27,
      "track": "sched",
      "title": "Preemptive round-robin scheduling",
      "summary": "Run more than one kernel task",
      "items": [
        "Timer-triggered preemption",
        "Round-robin runnable selection",
        "Interrupt-return task switching"
      ],
      "limitation": "No multicore scheduler",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 28,
      "track": "sched",
      "title": "Mutexes & semaphores",
      "summary": "Synchronize and block kernel tasks",
      "items": [
        "Mutex ownership and waiters",
        "Semaphore blocking and wakeups",
        "Serialize access in single-BSP implementation"
      ],
      "limitation": "Not SMP-safe",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 29,
      "track": "io",
      "title": "Input queue & GOP console",
      "summary": "Make the 64-bit kernel interactive",
      "items": [
        "PS/2 IRQ input queue",
        "GOP framebuffer text rendering",
        "Printable ASCII handling"
      ],
      "limitation": "Text console, not desktop GUI",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 30,
      "track": "io",
      "title": "Interactive kernel shell",
      "summary": "Expose kernel diagnostics interactively",
      "items": [
        "Shell command parsing",
        "Interactive keyboard-driven prompt",
        "Kernel diagnostic command dispatch"
      ],
      "limitation": "Kernel shell, not a complete userspace shell",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase24-30-x86-64-platform-scheduler-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 31,
      "track": "user",
      "title": "Ring 3 user mode",
      "summary": "Enter unprivileged user execution",
      "items": [
        "User code/data descriptors",
        "TSS.RSP0 kernel stack setup",
        "IRETQ transitions to Ring 3"
      ],
      "limitation": "Experimental userspace ABI",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/d4914a7daf4ee6e4a114f5495887ad9531bf16e4",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase31-35-x86-64-user-processes.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 32,
      "track": "user",
      "title": "Process address spaces",
      "summary": "Isolate userspace memory",
      "items": [
        "Separate CR3 per process",
        "Supervisor/user page permissions",
        "Guard pages and NX protection"
      ],
      "limitation": "No complete security certification",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/d4914a7daf4ee6e4a114f5495887ad9531bf16e4",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase31-35-x86-64-user-processes.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 33,
      "track": "user",
      "title": "System call ABI",
      "summary": "Provide controlled kernel services",
      "items": [
        "Custom int 0x80 entry",
        "Calls 1–5: write, exit, yield, getpid, ticks",
        "Bounded user-pointer copying"
      ],
      "limitation": "Custom ABI; not POSIX compatibility",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/d4914a7daf4ee6e4a114f5495887ad9531bf16e4",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase31-35-x86-64-user-processes.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 34,
      "track": "user",
      "title": "ELF64 executable loader",
      "summary": "Load and execute a standalone user program",
      "items": [
        "Validate ELF64 headers and segments",
        "Map static executable into process",
        "Run standalone hello sample"
      ],
      "limitation": "Static executable subset",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/d4914a7daf4ee6e4a114f5495887ad9531bf16e4",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase31-35-x86-64-user-processes.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 35,
      "track": "user",
      "title": "Process lifecycle & fault containment",
      "summary": "Manage user execution and cleanup",
      "items": [
        "Process exit and lifecycle tracking",
        "Contain user-mode exceptions",
        "Reap process resources"
      ],
      "limitation": "Not a production sandbox",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/d4914a7daf4ee6e4a114f5495887ad9531bf16e4",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase31-35-x86-64-user-processes.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 36,
      "track": "storage",
      "title": "PCI discovery",
      "summary": "Find devices and validate their resources",
      "items": [
        "Enumerate PCI devices",
        "Decode 32-bit and 64-bit BARs",
        "Bound capability-chain traversal"
      ],
      "limitation": "No universal PCI device drivers",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c884de55eb96e792dd0e89ab4e6222f52aba5ff1",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase36-40-x86-64-storage-vfs-fat32.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 37,
      "track": "storage",
      "title": "Block-device interface",
      "summary": "Define bounded sector I/O",
      "items": [
        "Expose block-device geometry",
        "Validate block ranges",
        "Provide bounded read interface"
      ],
      "limitation": "Limited block subsystem",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c884de55eb96e792dd0e89ab4e6222f52aba5ff1",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase36-40-x86-64-storage-vfs-fat32.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 38,
      "track": "storage",
      "title": "VirtIO block reads",
      "summary": "Read from an emulated disk",
      "items": [
        "Modern VirtIO PCI transport",
        "Split-ring queue",
        "Synchronous polled read requests"
      ],
      "limitation": "Initially read-only; one in-flight request",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c884de55eb96e792dd0e89ab4e6222f52aba5ff1",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase36-40-x86-64-storage-vfs-fat32.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 39,
      "track": "storage",
      "title": "Virtual filesystem layer",
      "summary": "Unify file lookup and read operations",
      "items": [
        "Mount a filesystem through VFS",
        "Resolve filesystem paths",
        "List directories and read files"
      ],
      "limitation": "Limited filesystem operations",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c884de55eb96e792dd0e89ab4e6222f52aba5ff1",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase36-40-x86-64-storage-vfs-fat32.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 40,
      "track": "storage",
      "title": "FAT32 & disk-based ELF",
      "summary": "Read files and execute disk programs",
      "items": [
        "Validate FAT32 volume and cluster chains",
        "Read directory entries and files",
        "Run /bin/hello.elf from disk"
      ],
      "limitation": "Bounded file size of 64 KiB",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c884de55eb96e792dd0e89ab4e6222f52aba5ff1",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase36-40-x86-64-storage-vfs-fat32.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 41,
      "track": "storage",
      "title": "Partition validation",
      "summary": "Validate disk layout before mounting",
      "items": [
        "Parse GPT and MBR layouts",
        "Check GPT header and table CRCs",
        "Reject invalid bounds and overlapping partitions"
      ],
      "limitation": "Supported test-disk formats only",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase41-45-x86-64-writable-storage.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 42,
      "track": "storage",
      "title": "Writable block & VirtIO storage",
      "summary": "Support sector writes and flushes",
      "items": [
        "Add bounded block write interface",
        "VirtIO OUT and FLUSH requests",
        "Respect read-only device capability"
      ],
      "limitation": "Synchronous single in-flight request",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase41-45-x86-64-writable-storage.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 43,
      "track": "storage",
      "title": "FAT32 file & directory mutations",
      "summary": "Mutate a dedicated test filesystem",
      "items": [
        "Mirrored FAT cluster allocation",
        "Create, replace and delete short-name files",
        "Create and remove empty directories",
        "Validate bounded file operations"
      ],
      "limitation": "8.3 names; 64 KiB files; not journaled or crash-safe",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase41-45-x86-64-writable-storage.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 44,
      "track": "user",
      "title": "File descriptors & file syscalls",
      "summary": "Let user programs access files",
      "items": [
        "Custom syscalls 6–10: open, read, file_write, close, seek",
        "Stage writes and commit on close",
        "Validate user copies and clean up descriptors",
        "Exercise filesystem test program"
      ],
      "limitation": "Limited descriptor ABI; not POSIX",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase41-45-x86-64-writable-storage.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 45,
      "track": "storage",
      "title": "Persistent filesystem & disk shell",
      "summary": "Retain file changes across emulator boots",
      "items": [
        "Canonical current working directory",
        "disk pwd, cd, ls, cat, stat, mkdir, rmdir",
        "disk touch, write, append, rm, run, version",
        "Dedicated writable disk persists across boots"
      ],
      "limitation": "Dedicated QEMU fixture; not production or physical-disk qualification",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea/docs/phase41-45-x86-64-writable-storage.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 46,
      "track": "storage",
      "title": "Offline filesystem integrity checker",
      "summary": "Validate the dedicated FAT32 image outside the kernel",
      "items": [
        "Inspect GPT and reserved sectors against the generated template",
        "Verify FAT mirrors, flags, directory entries, exact chain lengths and VFAT checksums",
        "Detect cycles, cross-links and orphaned allocated clusters"
      ],
      "limitation": "Known generated image layout only; no arbitrary FAT repair, content authentication or physical disk support.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3653070a6de7dc7dc6df7fe0014b3701e28af80b",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/3653070a6de7dc7dc6df7fe0014b3701e28af80b/docs/phase46-50-storage-reliability.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 47,
      "track": "storage",
      "title": "Pre-session recovery snapshots",
      "summary": "Preserve a validated recoverable disk candidate",
      "items": [
        "Cooperative launcher lock and validated pre-launch snapshot",
        "Flush temporary snapshot before replacing previous image",
        "Separate recovered image without overwriting the original"
      ],
      "limitation": "One pre-session snapshot; changes since launch may be lost. Not per-operation journaling or automatic rollback.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3653070a6de7dc7dc6df7fe0014b3701e28af80b",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/3653070a6de7dc7dc6df7fe0014b3701e28af80b/docs/phase46-50-storage-reliability.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 48,
      "track": "storage",
      "title": "Long filenames and directory expansion",
      "summary": "Extend the supported FAT32 directory subset",
      "items": [
        "Support bounded VFAT name records and deterministic short aliases",
        "Validate ordinal, checksum, terminator and padding",
        "Grow directory chains when contiguous slots are unavailable"
      ],
      "limitation": "Uppercase ASCII subset, up to 26 characters; no full Unicode or arbitrary external layouts. Paths: 120 bytes/eight components; files: 64 KiB.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3653070a6de7dc7dc6df7fe0014b3701e28af80b",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/3653070a6de7dc7dc6df7fe0014b3701e28af80b/docs/phase46-50-storage-reliability.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 49,
      "track": "storage",
      "title": "Bounded sector cache",
      "summary": "Reuse completed device reads",
      "items": [
        "32 direct-mapped 512-byte cache lines (16 KiB payload)",
        "Invalidate affected line after write and all lines after error",
        "Expose hit and miss counters through disk command"
      ],
      "limitation": "Synchronous single-device/single-writer design; no asynchronous I/O, measured throughput claim or write-back cache.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3653070a6de7dc7dc6df7fe0014b3701e28af80b",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/3653070a6de7dc7dc6df7fe0014b3701e28af80b/docs/phase46-50-storage-reliability.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 50,
      "track": "storage",
      "title": "File copy and move",
      "summary": "Copy and verify a regular file before removing its source",
      "items": [
        "cp copies a regular file to a new path",
        "mv verifies copied data through VFS before deleting source",
        "Regression covers conflicts and persistence across boots"
      ],
      "limitation": "Move is non-atomic; an error may leave both copies. No recursive directories or permission preservation.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3653070a6de7dc7dc6df7fe0014b3701e28af80b",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/3653070a6de7dc7dc6df7fe0014b3701e28af80b/docs/phase46-50-storage-reliability.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 51,
      "track": "io",
      "title": "Interactive startup and shell controls",
      "summary": "Improve the prompt, history and QEMU session controls",
      "items": [
        "Single visible welcome after startup tests; early diagnostics remain serial",
        "Blinking cursor and last 16 nonempty commands; bounded tree traversal",
        "QEMU launcher shutdown, exit and reboot request after disk flush"
      ],
      "limitation": "QEMU launcher controls only; not physical ACPI power management. History is in memory, serial logs may contain typed input; never type secrets.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/a1d2bda2be4a57bdc442d8364e5704cc869f92c6",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/a1d2bda2be4a57bdc442d8364e5704cc869f92c6/docs/phase51-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 52,
      "track": "shell",
      "title": "Command-line editing",
      "summary": "Edit input at the cursor instead of only at the end",
      "items": [
        "Decode extended keyboard make codes",
        "Maintain input cursor and length independently",
        "Left/right, Home/End, Delete and Backspace; preserve history navigation"
      ],
      "limitation": "127 printable ASCII characters; assumes enough visible framebuffer rows; serial redraws are not cursor-aware.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172/docs/phase52-55-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 53,
      "track": "shell",
      "title": "Tab completion",
      "summary": "Complete built-in commands and mounted filesystem names",
      "items": [
        "Complete from command/path prefixes",
        "Find common prefix for multiple matches",
        "Append slash for directories; handle case-insensitive matching"
      ],
      "limitation": "At end of line only; no alternatives list or quoted-argument parsing.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172/docs/phase52-55-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 54,
      "track": "shell",
      "title": "Command chaining and output redirection",
      "summary": "Validate and execute bounded semicolon-separated commands",
      "items": [
        "Syntax pass before execution, up to eight commands per line",
        "Single quotes preserve literal operators",
        "Text redirection for echo, pwd and cat using > and >>"
      ],
      "limitation": "No rollback, pipes, conditional chains, input redirection or expansion. Redirection can overwrite files; cat reads at most 4096 bytes.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172/docs/phase52-55-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 55,
      "track": "shell",
      "title": "Bounded script interpreter",
      "summary": "Run an allowlisted text script from the mounted filesystem",
      "items": [
        "Read a snapshot of at most 4096 bytes and validate all lines before execution",
        "Accept LF/CRLF, tabs and whole-line comments; 64 lines/127 characters each",
        "Allowlist basic read/diagnostic commands; reject nested source, power and program launch"
      ],
      "limitation": "Phase 55 began with a restricted command list. Phases 71–80 added variables, arithmetic and bounded loops. Review scripts before running them because redirection can replace files.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172/docs/phase52-55-shell.md",
      "verification": "The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 56,
      "track": "shell",
      "title": "Redirection checks",
      "summary": "Validate the command before opening its destination.",
      "items": [
        "An empty echo still writes one newline. The parser stops at the redirect so the filename cannot become part of the message.",
        "echo one; cat >",
        "The missing operand invalidates the line before the first echo runs."
      ],
      "limitation": "Input is limited to 127 characters. Validation cannot undo an earlier successful line.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c0261543f5f950ebf2a538b177f0d82b8f1a683d",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase56-shell-redirection.md",
      "verification": "The hosted suite checks this milestone. The example illustrates the behaviour in the guest. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 57,
      "track": "shell",
      "title": "Double quotes and escapes",
      "summary": "Keep punctuation inside an argument.",
      "items": [
        "The lexer tracks matching quotes. A backslash outside single quotes protects the following character from being read as an operator.",
        "echo \"one; two\"",
        "One line contains both words and the semicolon."
      ],
      "limitation": "An unclosed quote or trailing backslash rejects the entire line.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f51b008a07069eb39c26e5b807d514f497903961",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase57-shell-quoting.md",
      "verification": "The hosted suite checks this milestone. The example illustrates the behaviour in the guest. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 58,
      "track": "shell",
      "title": "Ctrl shortcuts",
      "summary": "Edit a command without retyping it.",
      "items": [
        "Left and right Ctrl have independent state. Ctrl+A and Ctrl+E move to the ends, Ctrl+K removes the suffix and Ctrl+U clears the line.",
        "Type echo red blue, then press Ctrl+W",
        "The previous word disappears while the earlier text remains editable."
      ],
      "limitation": "These shortcuts edit the line. They do not send signals to a running program.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/39e46861f3ba40ae6547e72a2b86f99e53f56958",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase58-keyboard-controls.md",
      "verification": "The hosted suite checks this milestone. The example illustrates the behaviour in the guest. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 59,
      "track": "storage",
      "title": "File counts",
      "summary": "Count newlines, words and bytes with wc.",
      "items": [
        "A final word can exist without a trailing newline. The command tracks whitespace boundaries separately from the number of newline bytes.",
        "wc /readme.txt",
        "The sample file has 1 newline, 3 words and 23 bytes."
      ],
      "limitation": "This accepts regular files up to 64 KiB. Directories are rejected.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ad454106d8bd6bfe573061d93446280a2cbaf392",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase59-file-counts.md",
      "verification": "The hosted suite checks this milestone. The example illustrates the behaviour in the guest. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 60,
      "track": "storage",
      "title": "File checksums",
      "summary": "Detect accidental changes with CRC-32.",
      "items": [
        "The checksum uses the original bytes, including zero bytes that a terminal cannot display. A change in printed formatting alone does not change the input.",
        "crc32 /readme.txt",
        "Run twice without editing the file. The eight hexadecimal digits should match."
      ],
      "limitation": "CRC-32 cannot authenticate a file or establish who created it.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/229d11f10e0696b1618dc61639bd22cbed77c638",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase60-file-checksum.md",
      "verification": "The hosted suite checks this milestone. The example illustrates the behaviour in the guest. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 61,
      "track": "storage",
      "title": "FAT32 range reads",
      "summary": "Read a specific portion of a regular file.",
      "items": [
        "The filesystem validates the complete cluster chain first. It then reads only the data sectors overlapping the requested range, even when that range crosses a cluster boundary.",
        "SNAROS P61 FAT32 RANGE READ OK",
        "Look for this marker in both QEMU serial logs. It records the guest check for range reads."
      ],
      "limitation": "Checking the chain still costs work. The 64 KiB file limit remains.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/71be136e1f39b69c924a5fcaf7ea3e5ee6dffd8a",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase61-vfs-range-reads.md",
      "verification": "The regression requires hosted evidence and the guest marker in serial-128M.log and serial-512M.log. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 62,
      "track": "storage",
      "title": "Buffered file streams",
      "summary": "Keep a cursor and a 1,024-byte window for each open stream.",
      "items": [
        "Seeking outside the current window triggers a refill on the next read. A failed refill invalidates the cache so a retry cannot return stale bytes. Phase 62.1 added guest checks and evidence reporting.",
        "SNAROS P62 BUFFERED STREAM OK",
        "Check both serial logs. End of file is a successful short read, whereas a failed read reports only the bytes already delivered."
      ],
      "limitation": "Each stream uses its own buffer. This does not increase the underlying file size limit.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/e79a8d36374bffda36d3c604a3df83f26ea601ca",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/arch/x86_64/storage/stream64.c",
      "verification": "The regression requires hosted evidence and the guest marker in serial-128M.log and serial-512M.log. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 63,
      "track": "storage",
      "title": "Streaming file commands",
      "summary": "Process files that span multiple buffer windows.",
      "items": [
        "The sample file is 1,301 bytes long. A word begins in the first 1,024 bytes and continues in the next window. The counter must remember that the word has already started.",
        "wc /docs/chain.txt",
        "Expect 0 newlines, 1 word and 1301 bytes on the sample volume."
      ],
      "limitation": "Raw counts and checksums preserve binary data. Terminal output may replace nonprinting bytes.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 64,
      "track": "storage",
      "title": "First lines with head",
      "summary": "Read just the beginning of a file.",
      "items": [
        "The scanner can stop after the requested number of lines. This makes the first line easy to inspect without printing the whole file.",
        "head 1 /readme.txt",
        "The sample starts with snarOS storage online."
      ],
      "limitation": "The default is ten lines. Put the decimal count before the path.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 65,
      "track": "storage",
      "title": "Last lines with tail",
      "summary": "Locate the end of a file without saving all earlier lines.",
      "items": [
        "The stream moves backward to locate the starting line, then prints forward. A final newline terminates the last line without adding an extra blank record.",
        "tail 1 /readme.txt",
        "Compare with head on the one-line sample. Both display the same line."
      ],
      "limitation": "Counts range from 0 to 65536. Long lines can span several buffers.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 66,
      "track": "storage",
      "title": "Literal search with grep",
      "summary": "Find text across a stream refill.",
      "items": [
        "A prefix table keeps track of how much of the search term already matched. The reader can find a word split across two buffers, then seek back to print the line once.",
        "grep storage /readme.txt",
        "The sample line appears once. Searching for a missing word produces no matching line."
      ],
      "limitation": "The pattern is a case-sensitive literal token. Regular expressions are unsupported.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 67,
      "track": "storage",
      "title": "Byte comparison with cmp",
      "summary": "Find the first difference between two files.",
      "items": [
        "Two streams advance together. When one ends earlier, its length is also the offset of the first missing byte.",
        "cmp /readme.txt /docs/empty.txt",
        "The sample files differ at offset 0. Comparing a file with itself reports Identical."
      ],
      "limitation": "Offsets start at zero. The command stops at the first difference.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 68,
      "track": "storage",
      "title": "Hexadecimal view",
      "summary": "Inspect bytes that have no printable character.",
      "items": [
        "Each row begins with a byte offset and contains up to 16 bytes. The first two digits in each byte describe its value in base 16.",
        "hexdump /readme.txt",
        "The first bytes 73 6e 61 72 4f 53 spell snarOS in ASCII."
      ],
      "limitation": "A byte dump shows stored values without interpreting the file format.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 69,
      "track": "storage",
      "title": "Printable strings",
      "summary": "Extract readable fragments from binary input.",
      "items": [
        "The scanner holds the first four printable bytes. Only when the fourth arrives does it emit the run, avoiding isolated characters in binary data.",
        "strings /readme.txt",
        "The sample greeting appears as a printable run."
      ],
      "limitation": "Runs shorter than four bytes are skipped. This is an ASCII scan.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 70,
      "track": "storage",
      "title": "Recursive file discovery",
      "summary": "Find names below a starting directory.",
      "items": [
        "The walker compares the search fragment with each name and prints its path. It ignores ASCII case, so a lowercase query can find an uppercase disk entry.",
        "find / chain",
        "Look for /DOCS/CHAIN.TXT on the sample disk."
      ],
      "limitation": "The walk stops at 64 directories, depth 8 or 256 visited entries. Narrow the starting path if truncated.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/8c2a78ef03561737f8dae81457925bae805b8813",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase63-70-file-operations.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 71,
      "track": "shell",
      "title": "Session variables",
      "summary": "Keep a named value in the foreground shell.",
      "items": [
        "The shell stores a name and its value in one of 16 slots. A later command can retrieve it without reopening a file.",
        "set name Nani; get name",
        "The shell prints Nani."
      ],
      "limitation": "Names are at most 15 characters and values at most 95 bytes. Reboot clears them.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 72,
      "track": "shell",
      "title": "Inspect and remove variables",
      "summary": "List the session and release an unused slot.",
      "items": [
        "The env command shows the current bindings. Removing a name frees its slot for another variable.",
        "set name Nani; env; unset name",
        "The list includes name=Nani. Run env again to check that the entry is gone."
      ],
      "limitation": "The variables belong to the foreground shell and are not exported to user programs.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 73,
      "track": "shell",
      "title": "Variable expansion",
      "summary": "Insert a saved value into a command argument.",
      "items": [
        "The parser recognises operators before substituting values. A semicolon stored in a variable cannot introduce another command.",
        "set os snarOS; echo \"Hello $os\"",
        "The greeting reads Hello snarOS. Single quotes would keep the dollar expression literal."
      ],
      "limitation": "Spaces can still separate operands in the shell grammar.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 74,
      "track": "shell",
      "title": "Integer arithmetic",
      "summary": "Evaluate an expression with two operands.",
      "items": [
        "The calculator accepts signed decimal numbers or names holding numbers. It checks the operation before returning a result.",
        "calc 7 * 6",
        "The shell prints 42."
      ],
      "limitation": "Use spaces between tokens. Signed 32-bit overflow and division by zero stop the chain.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 75,
      "track": "shell",
      "title": "Store a calculation",
      "summary": "Save an arithmetic result for another command.",
      "items": [
        "The calculation finishes before the destination changes. If arithmetic fails, the previous value stays available.",
        "let n 1 + 2",
        "The shell prints 3. Enter get n to read it back."
      ],
      "limitation": "The right side takes two operands and one operator.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 76,
      "track": "shell",
      "title": "Conditions with test",
      "summary": "Compare a value with a threshold.",
      "items": [
        "Numeric comparisons resolve a variable name as a number. Equality compares text, so use dollar expansion when comparing the stored text itself.",
        "set n 3; test n ge 3",
        "The result is true because the value equals the threshold."
      ],
      "limitation": "Use ge, gt, le and lt for numbers. The eq and ne operators compare strings.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 77,
      "track": "shell",
      "title": "Conditional commands",
      "summary": "Run a command only when its condition holds.",
      "items": [
        "The shell evaluates the comparison first. If it succeeds, the following command runs once. Changing the value lets you check both paths.",
        "set n 3; if n gt 2 echo ready",
        "The shell prints ready. Setting n to 2 skips the greeting."
      ],
      "limitation": "This form accepts one command and has no else branch.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 78,
      "track": "shell",
      "title": "Bounded repetition",
      "summary": "Repeat a small operation a fixed number of times.",
      "items": [
        "Using the bare name n makes arithmetic read the updated value on each iteration. A dollar expression would expand just once before the loop.",
        "set n 3; repeat 3 let n n + 1",
        "The three results are 4, 5 and 6."
      ],
      "limitation": "The count is limited to 32. Nested loops are rejected.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 79,
      "track": "shell",
      "title": "Assertions",
      "summary": "Stop a command chain when an assumption fails.",
      "items": [
        "An assertion makes a condition mandatory. This is useful when a later step depends on the result of a calculation.",
        "set n 6; assert $n eq 6; echo passed",
        "The shell prints passed. Change the expected 6 to 7 to skip the final echo."
      ],
      "limitation": "An assertion failure leaves earlier changes in place.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 80,
      "track": "shell",
      "title": "Script diagnostics",
      "summary": "Locate the line that stops a script.",
      "items": [
        "Create a fresh script on a disposable guest volume. The first line sets a value and the second deliberately checks for a different value. Inspect the file before running it.",
        "echo 'set n 1' > /check80.sh\necho 'assert $n eq 2' >> /check80.sh\nsource /check80.sh",
        "Expect Script error at line 2. The first assignment has already run."
      ],
      "limitation": "Use an unused filename because > overwrites it. Scripts allow 4096 bytes, 64 lines and 127 characters per line.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/50d67783301f71c06c41793bb8185a6d2669dd05",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase71-80-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 81,
      "track": "shell",
      "title": "Text pipelines",
      "summary": "Send a built-in command’s output to a filter.",
      "items": [
        "The first stage produces text. The shell passes that text to the next stage in a shared buffer, so no intermediate disk file is needed.",
        "echo stream | upper",
        "The result is STREAM."
      ],
      "limitation": "These stages run sequentially with a 4096-byte text limit. Phase 99 introduces scheduled ELF pipelines.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 82,
      "track": "shell",
      "title": "Multiple text filters",
      "summary": "Combine several small operations in order.",
      "items": [
        "The first stage adds a newline. Uppercase conversion preserves it and the final counter includes that byte in the total.",
        "echo a b | upper | wc",
        "Expect 1 newline, 2 words and 4 bytes."
      ],
      "limitation": "Up to four built-in stages can run together in a chain. A failed filter stops it.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 83,
      "track": "shell",
      "title": "Input redirection",
      "summary": "Feed a file directly to the first filter.",
      "items": [
        "The less-than operator tells the shell where to read the input. The counter receives text instead of opening the path itself.",
        "wc < /readme.txt",
        "Expect 1 3 23 on the original sample disk."
      ],
      "limitation": "The first stage must accept filter input. Only the last stage can redirect output.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 84,
      "track": "shell",
      "title": "Exit status",
      "summary": "Read the result of the preceding command.",
      "items": [
        "The status code lets the next command distinguish success from failure. A false comparison sets 1 even though the comparison itself ran correctly.",
        "test a eq b; status",
        "The output is false followed by 1. The expression $? also reads the previous result."
      ],
      "limitation": "Some older commands only print diagnostics. Check output before relying on a status code.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 85,
      "track": "shell",
      "title": "Conditional chaining",
      "summary": "Choose the next command using the last exit code.",
      "items": [
        "The shell runs the right side of && on success and the right side of || on failure. This avoids running both branches for a simple fallback.",
        "test a eq b || echo fallback",
        "The failed comparison causes fallback to print."
      ],
      "limitation": "Operators are evaluated left to right within the limit of eight command groups.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 86,
      "track": "user",
      "title": "Background programs",
      "summary": "Launch a user program and return to the prompt.",
      "items": [
        "The ampersand gives the shell a job to track. The program can finish while you are entering another command.",
        "run /bin/hello.elf &",
        "Note the job ID. Use jobs to inspect it and wait with that ID to collect it."
      ],
      "limitation": "Job control is interactive. Six user task slots are shared with foreground programs.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 87,
      "track": "user",
      "title": "Inspect jobs and tasks",
      "summary": "Distinguish shell jobs from other scheduled work.",
      "items": [
        "A job is a task the shell manages. The process listing also includes other task types, so the lists serve different purposes.",
        "jobs\nps",
        "Compare the job IDs with the task listing while a job is present."
      ],
      "limitation": "Completed jobs occupy slots until collected. IDs can be reused.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 88,
      "track": "user",
      "title": "Wait and terminate",
      "summary": "Collect a finished job or stop a paused one.",
      "items": [
        "Wait retrieves the exit result and frees the job slot. For a separate test, start creates a paused job that cannot finish before you inspect it.",
        "run /bin/hello.elf &\njobs",
        "Use wait with the displayed ID. The sample program exits with 42. For a paused test job, kill followed by its verified ID removes it."
      ],
      "limitation": "Check the ID immediately before acting. Only shell-owned jobs are eligible.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 89,
      "track": "user",
      "title": "Foreground resume",
      "summary": "Bring a stopped job back to the foreground.",
      "items": [
        "The fg command resumes a paused program, waits for it, prints buffered output and releases the slot. The bg command resumes it without waiting.",
        "start /bin/hello.elf\njobs",
        "Type fg followed by the new ID. Expect the greeting and exit code 42."
      ],
      "limitation": "The job stores the first 1024 output bytes and reports truncation beyond that.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 90,
      "track": "shell",
      "title": "Shell integration checks",
      "summary": "Combine input, filtering and status in one test.",
      "items": [
        "A sample file flows through a literal search and a counter. The trailing success condition checks whether the chain completed before printing confirmation.",
        "cat < /readme.txt | grep storage | wc && echo verified\necho $?",
        "Expect 1 3 23, then verified, then 0 on the sample disk."
      ],
      "limitation": "This checks the sequential text path. A separate scheduler test covers job transitions.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/2aa7637d0497a15148664cf8a95416ac9f4bd4dc",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase81-90-shell.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 91,
      "track": "ipc",
      "title": "Per-task standard handles",
      "summary": "Give each task independent input, output and error slots.",
      "items": [
        "A child can close its own input without changing the descriptor table of another child. Each task keeps the three standard slots alongside four ordinary file slots.",
        "run err | run count",
        "The greeting appears separately. The counter receives zero bytes on the normal output path."
      ],
      "limitation": "The standard slots are private to each task. General descriptor duplication is unavailable.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 92,
      "track": "ipc",
      "title": "Standard stream calls",
      "summary": "Read, write and close descriptors 0, 1 and 2.",
      "items": [
        "Descriptor 0 carries input, 1 carries ordinary output and 2 carries diagnostics. The older write call also follows standard output, allowing older programs to feed a pipe.",
        "run /bin/hello.elf | run upper",
        "The greeting appears in uppercase after the filter reads the original program’s output."
      ],
      "limitation": "Unconnected standard input returns end of file. It does not read keyboard input.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 93,
      "track": "ipc",
      "title": "Circular pipe buffers",
      "summary": "Move binary data through a fixed amount of memory.",
      "items": [
        "Each adjacent pair shares a 256-byte queue. As the reader consumes bytes the writer can reuse the freed space, including after the queue wraps back to the beginning.",
        "run burst | run count",
        "The producer sends 32 blocks of 256 bytes. The reader counts 8192 bytes through one small queue."
      ],
      "limitation": "Each transfer is capped at 256 bytes. The queue never holds the whole burst.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 94,
      "track": "ipc",
      "title": "Blocking and wakeup",
      "summary": "Pause a stage when the pipe cannot progress.",
      "items": [
        "A reader waits when the queue is empty and a writer is still open. A writer waits for enough free space. On wakeup the saved system call retries without consuming data twice.",
        "run burst | run copy | run count",
        "The last stage still receives 8192 bytes even when reads and writes have different sizes."
      ],
      "limitation": "The scheduler switches tasks on one CPU. The total alone does not measure how often a stage blocked.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 95,
      "track": "ipc",
      "title": "Pipeline inheritance",
      "summary": "Connect each process to the correct pipe ends.",
      "items": [
        "The launcher builds a chain before starting any stage. The middle task reads the first pipe and writes to the second. Its private address space stays separate.",
        "run emit | run copy | run upper",
        "The middle stage forwards the greeting unchanged and the final stage prints HELLO FROM PIPE."
      ],
      "limitation": "Ordinary open files and unrelated pipe endpoints are excluded from inheritance.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 96,
      "track": "ipc",
      "title": "End of file and broken pipes",
      "summary": "Wake the other end when a handle closes.",
      "items": [
        "When the last writer closes, a reader can drain the remaining bytes and then finish. When the reader leaves first, a writer receives an error instead of waiting forever.",
        "run emit | run count",
        "The count ends at 16 because the reader sees end of file after the queued greeting."
      ],
      "limitation": "A write with no reader returns -32. The greeting test exercises the normal close path.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 97,
      "track": "ipc",
      "title": "Parent process identity",
      "summary": "Record which task launched each child.",
      "items": [
        "The kernel stores the parent task ID. System call 11 lets a child identify its parent, while another child cannot collect that sibling’s exit result.",
        "run emit | run upper\nps",
        "The pipeline completes under the launching shell. The ownership check itself is covered by the hosted tests."
      ],
      "limitation": "Users cannot yet create arbitrary child processes from their own programs.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 98,
      "track": "ipc",
      "title": "Exit and collection",
      "summary": "Release pipe endpoints before the parent collects a child.",
      "items": [
        "If the writer kept the pipe open until collection, the reader might wait forever. Closing handles at exit lets the reader finish and leaves the parent free to collect the result.",
        "run burst | run count\nps",
        "Look for 8192 and check that the finished pipeline leaves no child tasks behind."
      ],
      "limitation": "Only the parent can collect a child. Background ELF pipelines are outside this implementation.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 99,
      "track": "ipc",
      "title": "Concurrent ELF pipelines",
      "summary": "Schedule two to four user programs connected by pipes.",
      "items": [
        "The launcher prepares every stage first. If a file cannot load as an executable it rolls back the tasks already created. After a normal run the last stage determines the exit status.",
        "run emit | run /readme.txt\necho $?\nrun emit | run count",
        "The text file deliberately fails to load. Expect 125 followed by a working count of 16 on retry."
      ],
      "limitation": "Use the interactive foreground shell. A chain cannot mix built-in filters with ELF stages.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    },
    {
      "id": 100,
      "track": "ipc",
      "title": "Pipeline regression and cleanup",
      "summary": "Verify the full four-stage transfer and check for leftover tasks.",
      "items": [
        "The first process writes 8192 bytes. Two copy processes forward the data through three separate 256-byte pipes. The counter reads at most 113 bytes at once, so the boundaries of reads and writes differ.",
        "run burst | run copy | run copy | run count\nps",
        "Expect 8192 and Pipeline exit: 0. Check the task list for leftover children. CI also checks repeated launches and failure cleanup at 128 MiB and 512 MiB."
      ],
      "limitation": "The kernel schedules these processes on one virtual CPU. Physical hardware, multicore execution and general POSIX compatibility remain unverified.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f118ae7930d9517ff6d82dd417320cefc58eb419",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/dbae3d48138021ca836ecb46dd3b565bf31a8e98/docs/phase91-100-ipc.md",
      "verification": "The test runner checks hosted results and expected console output on both 128 MiB and 512 MiB QEMU boots. The example above may use different inputs. The Phase 100 regression passed on the merged x86-64 revision. This is integrated QEMU and host evidence, not independent hardware certification.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/53275946305"
    }
  ],
  "verified": [
    {
      "icon": "BOOT",
      "title": "x86-64 UEFI",
      "text": "ELF64 loader, firmware handoff, memory map and GOP console.",
      "status": "verified"
    },
    {
      "icon": "CPU",
      "title": "CPU & interrupts",
      "text": "GDT, TSS, IST, IDT, ACPI, I/O APIC and HPET-calibrated timer.",
      "status": "verified"
    },
    {
      "icon": "MEM",
      "title": "Memory management",
      "text": "Physical frames, four-level paging, permissions, NX and growing kernel heap.",
      "status": "verified"
    },
    {
      "icon": "TASK",
      "title": "Kernel multitasking",
      "text": "Guarded stacks, preemptive round-robin scheduling, mutexes and semaphores on one CPU.",
      "status": "verified"
    },
    {
      "icon": "USER",
      "title": "User processes",
      "text": "Ring 3, separate address spaces, custom syscalls, ELF64 loading and fault containment.",
      "status": "verified"
    },
    {
      "icon": "DISK",
      "title": "Persistent storage",
      "text": "PCI, VirtIO, bounded FAT32 persistence, offline checks, recovery snapshots, long filenames and read cache.",
      "status": "verified"
    },
    {
      "icon": "SHELL",
      "title": "Interactive shell",
      "text": "Session variables, checked arithmetic, bounded loops, filters, exit codes and interactive job control.",
      "status": "verified"
    },
    {
      "icon": "VFS",
      "title": "Streaming file tools",
      "text": "Read by offset, search across 1 KiB windows, compare bytes and locate files by name.",
      "status": "verified"
    },
    {
      "icon": "IPC",
      "title": "Process pipelines",
      "text": "Two to four ELF programs exchange bytes through blocking pipes. Each process has private standard handles.",
      "status": "verified"
    },
    {
      "icon": "CI",
      "title": "Regression evidence",
      "text": "Binary audit, hosted checks and QEMU boots with 128 MiB and 512 MiB passed at the Phase 100 revision.",
      "status": "verified"
    }
  ],
  "nextTracks": [
    {
      "title": "Filesystem reliability",
      "text": "Per-operation crash consistency, full VFAT interoperability, timestamps, permissions, stronger recovery and integrity guarantees."
    },
    {
      "title": "Storage & devices",
      "text": "Asynchronous I/O, scalable/write-back caching, physical storage controller drivers and hardware validation."
    },
    {
      "title": "Userspace foundations",
      "text": "General process creation, descriptor duplication, a C runtime, credentials and file permissions."
    },
    {
      "title": "Multiprocessor support",
      "text": "SMP bring-up, per-CPU state, locking and scheduler scalability."
    },
    {
      "title": "Networking",
      "text": "Network drivers, protocol stack, sockets and secure transport."
    },
    {
      "title": "Desktop & ecosystem",
      "text": "Graphics/compositor, input stack, application model and packaging."
    },
    {
      "title": "Security & maintenance",
      "text": "Threat model, isolation audits, encryption, authenticated updates and recovery."
    },
    {
      "title": "Release qualification",
      "text": "Real hardware test matrix, performance benchmarks, accessibility, compatibility and long-term support."
    }
  ],
  "architecture": [
    {
      "phase": 90,
      "name": "Interactive kernel shell",
      "detail": "Variables, filters, conditional chains and shell jobs"
    },
    {
      "phase": 99,
      "name": "Process pipelines",
      "detail": "ELF stages, per-process handles, blocking pipes and cleanup"
    },
    {
      "phase": 35,
      "name": "User programs",
      "detail": "Static ELF64 programs and isolated process lifecycle"
    },
    {
      "phase": 44,
      "name": "System call boundary",
      "detail": "Custom int 0x80 ABI and file descriptors"
    },
    {
      "phase": 62,
      "name": "VFS & persistent filesystem",
      "detail": "Persistent FAT32, byte ranges and buffered streams"
    },
    {
      "phase": 42,
      "name": "Storage drivers",
      "detail": "PCI, VirtIO block reads/writes and flush"
    },
    {
      "phase": 28,
      "name": "Scheduling & synchronization",
      "detail": "Single-CPU preemptive tasks, locks and waits"
    },
    {
      "phase": 21,
      "name": "Virtual & physical memory",
      "detail": "Four-level paging, frames, heap and protection"
    },
    {
      "phase": 25,
      "name": "Platform & interrupts",
      "detail": "ACPI, local/I/O APIC, HPET and PS/2"
    },
    {
      "phase": 18,
      "name": "UEFI boot foundation",
      "detail": "ELF64 handoff and GOP information"
    }
  ],
  "devlog": [
    {
      "date": "2027-01-02",
      "kind": "x86-64",
      "phase": 100,
      "title": "Phases 91–100 · Processes connected by pipes",
      "description": "Four separately scheduled programs move 8192 bytes through three small queues. Regression checks cover failed launches, resource cleanup and repeat runs.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/dbae3d48138021ca836ecb46dd3b565bf31a8e98"
    },
    {
      "date": "2027-01-02",
      "kind": "x86-64",
      "phase": 90,
      "title": "Phases 81–90 · Text filters and job control",
      "description": "Connect built-in filters, check exit codes and pause or resume individual user programs from the shell.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/fb817b0824f64c597a125e8986f2b042b33d47a7"
    },
    {
      "date": "2027-01-02",
      "kind": "x86-64",
      "phase": 80,
      "title": "Phases 71–80 · A small scripting language",
      "description": "Session variables, checked arithmetic, conditions and bounded loops let scripts keep state. Failures now identify the affected line.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/359f93bef20295c8fe36e2f0753d3faa0ff7a07e"
    },
    {
      "date": "2027-01-01",
      "kind": "x86-64",
      "phase": 70,
      "title": "Phases 63–70 · Streaming file tools",
      "description": "Search across buffer boundaries, compare files byte by byte and find nested paths on the sample FAT32 volume.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/6a98a0b8ffa442308d3a74cc030894fec8413ab7"
    },
    {
      "date": "2027-01-01",
      "kind": "x86-64",
      "phase": 62,
      "title": "Phases 61–62 · Reading files in pieces",
      "description": "Range reads and a 1 KiB buffer let callers seek through a file. Phase 62.1 ties the report to actual guest and host logs.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/0215779da7915554398f05966fbafa2061d712ed"
    },
    {
      "date": "2027-01-01",
      "kind": "x86-64",
      "phase": 60,
      "title": "Phases 56–60 · Shell input and file checks",
      "description": "Commands reject malformed redirects, handle quoted operators and support Ctrl editing. File counts and CRC-32 make changes easier to spot.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/b54dab759f7af42d8444a516e748f2c07cd1d099"
    },
    {
      "date": "2026-12-30",
      "kind": "x86-64",
      "phase": 55,
      "title": "Phases 52–55 · Advanced shell",
      "description": "Phase 52 lets you edit a line, 53 completes names with Tab, 54 chains commands and redirects output, and 55 runs short scripts.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172"
    },
    {
      "date": "2026-12-30",
      "kind": "x86-64",
      "phase": 51,
      "title": "Phase 51 · Interactive startup",
      "description": "Welcome screen, blinking cursor, history, tree traversal and QEMU-only power controls.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/a1d2bda2be4a57bdc442d8364e5704cc869f92c6"
    },
    {
      "date": "2026-12-30",
      "kind": "x86-64",
      "phase": 50,
      "title": "Phases 46–50 · Storage reliability",
      "description": "Offline checker, pre-session snapshots, bounded long names, directory expansion, cache, copy and move.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3653070a6de7dc7dc6df7fe0014b3701e28af80b"
    },
    {
      "date": "2026-12-29",
      "kind": "x86-64",
      "phase": 45,
      "title": "Phases 41–45 · Writable storage",
      "description": "Partition validation, VirtIO writes, FAT32 mutations, file syscalls and persistent disk regression.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ec555b81347e6bad2e8cf65e0d00b5f1d597f1ea"
    },
    {
      "date": "2026-12-29",
      "kind": "x86-64",
      "phase": 40,
      "title": "Phases 36–40 · Readable storage",
      "description": "PCI discovery, block devices, VirtIO, VFS, FAT32 and disk-based ELF loading.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/c884de55eb96e792dd0e89ab4e6222f52aba5ff1"
    },
    {
      "date": "2026-12-29",
      "kind": "x86-64",
      "phase": 35,
      "title": "Phases 31–35 · Userspace",
      "description": "Ring 3, isolated processes, syscall dispatch, ELF64 and fault containment.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/d4914a7daf4ee6e4a114f5495887ad9531bf16e4"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 30,
      "title": "Phases 24–30 · Platform & tasks",
      "description": "ACPI, APIC timer, scheduler, synchronization, input, GOP and shell.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/ae5e3b028766586e4fd05a1a7ba9b72e83396720"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 23,
      "title": "Phases 22–23 · Heap & APIC",
      "description": "Mapped heap growth and local APIC interrupt handling.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/320c7e506b53ea061ca12dec94f9606ca4e14899"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 21,
      "title": "Phase 21 · Virtual memory",
      "description": "Four-level paging, page protection and rollback.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/a941abe1c0cf3860fc28a7b5446e8cdba212ab3d"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 20,
      "title": "Phase 20 · Physical memory",
      "description": "UEFI memory-map frame allocation and stress tests.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/213812b4c2bfa46dd3d41adfaddb1d2a9ce48899"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 19,
      "title": "Phase 19 · CPU foundation",
      "description": "64-bit descriptor tables, interrupt vectors and exception handling.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/fae4d5e81e87060b2e1161cfc8638c1486ae9c98"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 18,
      "title": "Architecture cutover",
      "description": "x86-64 UEFI becomes sole active architecture; i686 preserved as historical reference.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/6297cd2c835fbedfba58a4d99abd44e31525462b"
    },
    {
      "date": "2026-12-27",
      "kind": "x86-64",
      "phase": 18,
      "title": "Phase 18 · UEFI boot",
      "description": "ELF64 loader and OVMF regression foundation.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/68be169f77f63abd0e6d4e7390d0292be6c31e84"
    },
    {
      "date": "2026-12-27",
      "kind": "HISTORICAL",
      "phase": 17,
      "title": "Phase 17 · Migration preparation",
      "description": "Architecture abstraction layer.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/3c2b15dc75cfa3d855f4b7292cb7c94c6acf8586"
    },
    {
      "date": "2026-12-27",
      "kind": "HISTORICAL",
      "phase": 16,
      "title": "Phase 16 · Foundation audit",
      "description": "Serial diagnostics, strict build and CI.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/614ac25ce1690534f8075e337d130a1cf3abfb1b"
    },
    {
      "date": "2026-12-27",
      "kind": "HISTORICAL",
      "phase": 15,
      "title": "Phase 15 · Synchronization",
      "description": "Mutexes, semaphores and wait queues.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/30260b99397ea3a62c1d6e63a64c028dac9e891b"
    },
    {
      "date": "2026-12-21",
      "kind": "HISTORICAL",
      "phase": 14,
      "title": "Phases 13–14 · Kernel tasks",
      "description": "Cooperative contexts and interrupt-driven preemption.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/988b31206f629009f3bbf524f22dc7ca92e1c3b9"
    },
    {
      "date": "2026-12-20",
      "kind": "HISTORICAL",
      "phase": 12,
      "title": "Phases 8–12 · Memory & interrupts",
      "description": "IRQ input, PIT, E820, paging and dynamic allocation.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/df8841886dcf74fc5822318e21dad7e8a5862373"
    },
    {
      "date": "2026-12-19",
      "kind": "HISTORICAL",
      "phase": 7,
      "title": "Phases 5–7 · Legacy foundation",
      "description": "Hardened boot, text editor and exception handling.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/f0722a645ff14272df40ea6856e27928efe980df"
    },
    {
      "date": "2026-12-19",
      "kind": "HISTORICAL",
      "phase": 4,
      "title": "Phases 1–4 · First kernel",
      "description": "BIOS boot, protected mode, freestanding C, keyboard and terminal.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/283194e5a0b0c7740264feba98423c103ba61b65"
    },
    {
      "date": "2026-09-12",
      "kind": "HISTORICAL",
      "phase": 1,
      "title": "Project setup",
      "description": "Initial repository and engineering foundation. Setup is not counted as a numbered implementation phase.",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/1b94f30f19491431b6dbd2a85f1dc7408061b8b1"
    }
  ],
  "bootSteps": [
    {
      "title": "UEFI firmware",
      "description": "QEMU starts OVMF, the virtual computer’s firmware. OVMF finds the EFI application on the boot disk and starts it."
    },
    {
      "title": "ELF64 loader",
      "description": "The loader checks the kernel file and copies its segments into memory. The ELF64 header tells it where to begin execution."
    },
    {
      "title": "Firmware information",
      "description": "The loader collects a map of usable and reserved memory and the location of the screen’s pixel buffer. The kernel will need both after the handoff."
    },
    {
      "title": "Exit boot services",
      "description": "The loader gets the final memory map and ends UEFI boot services. From here the kernel must manage memory itself."
    },
    {
      "title": "Kernel entry",
      "description": "The 64-bit kernel sets up the processor and registers handlers so it can respond to faults and hardware events."
    },
    {
      "title": "Memory & devices",
      "description": "The kernel sets up memory protection, timers and scheduling. It also connects the virtual disk to the filesystem so commands can find files by name."
    },
    {
      "title": "Kernel shell",
      "description": "Type run emit | run upper at the QEMU prompt. Two programs exchange a greeting through a pipe. The uppercase result appears on the console."
    }
  ],
  "bootLines": [
    [
      "dim",
      "[ UEFI ] ELF64 kernel handoff"
    ],
    [
      "success",
      "[  OK  ] CPU tables / paging"
    ],
    [
      "success",
      "[  OK  ] APIC / timer / scheduler"
    ],
    [
      "success",
      "[  OK  ] User-mode process support"
    ],
    [
      "success",
      "[  OK  ] PCI / VirtIO / FAT32"
    ],
    [
      "success",
      "[  OK  ] Writable disk / file syscalls"
    ],
    [
      "success",
      "[  OK  ] Shell / jobs / pipes"
    ],
    [
      "dim",
      "[ TEST ] 128 MiB + 512 MiB"
    ],
    [
      "",
      ""
    ],
    [
      "success",
      "snarOS · Phase 100 checkpoint"
    ]
  ]
};
