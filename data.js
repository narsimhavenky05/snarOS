// Source-pinned implementation snapshot; update after verifying kernel CI.
window.SNAROS_DATA = {
  "projectMeta": {
    "repository": "https://github.com/narsimhavenky05/snarOS_operating_system",
    "revision": "65a5f9cb66f3f6ffbd8c4bb1361826196afd7172",
    "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375",
    "checkpoint": "30 Dec 2026",
    "latestPhase": 55,
    "notice": "55 numbered implementation phases recorded: 17 historical i686 and 38 active x86-64. Not a percentage of production OS completion. Early phases 1–15 are reconstructed from commit chronology, not individual phase tags."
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implemented in source; the integrated x86-64 strict build, hosted checks and OVMF regression suite passed at the Phase 55 checkpoint.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "limitation": "No loops, variables or POSIX compatibility; allowed redirection may overwrite files. Review scripts before running.",
      "status": "complete",
      "stage": "x86-64 UEFI",
      "commit": "https://github.com/narsimhavenky05/snarOS_operating_system/commit/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172",
      "documentation": "https://github.com/narsimhavenky05/snarOS_operating_system/blob/65a5f9cb66f3f6ffbd8c4bb1361826196afd7172/docs/phase52-55-shell.md",
      "verification": "Implementation is documented in the pinned source; integrated Phase 55 regression CI passed. Interactive behavior and real hardware are not independently certified.",
      "ci": "https://github.com/narsimhavenky05/snarOS_operating_system/actions/runs/52795552375"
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
      "text": "Keyboard and framebuffer text, history, tree, editing, Tab completion, chaining, text redirection and bounded scripts.",
      "status": "verified"
    },
    {
      "icon": "CI",
      "title": "Regression evidence",
      "text": "Strict build, binary audit, hosted tests and OVMF QEMU regression passed on the pinned commit.",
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
      "text": "C runtime, user utilities, process APIs, credentials and file permissions."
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
      "phase": 55,
      "name": "Interactive kernel shell",
      "detail": "Bounded command editing, autocomplete, chaining, redirection and scripts"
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
      "phase": 50,
      "name": "VFS & persistent filesystem",
      "detail": "FAT32 persistence, directory growth, read cache and bounded copying"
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
      "description": "The shell is ready for keyboard input. In the QEMU guest, type pwd to display the current directory or ls to list its contents. This browser walkthrough ends here."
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
      "[  OK  ] Storage reliability / shell editing"
    ],
    [
      "dim",
      "[ TEST ] Phase 52–55 regression passed"
    ],
    [
      "",
      ""
    ],
    [
      "success",
      "snarOS · Phase 55 checkpoint"
    ]
  ]
};
