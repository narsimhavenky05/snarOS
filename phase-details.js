/* Additive public engineering evidence model. Edit source-backed records before publishing stronger claims. */
window.SNAROS_DETAILS = {
  "profiles": [
    {
      "concept": "Toolchain isolation",
      "explanation": "A freestanding kernel cannot rely on your host operating system\u2019s C runtime. The cross-compiler emits i686 machine code, NASM builds boot and entry assembly, the linker fixes addresses, and QEMU boots the resulting disk image.",
      "verification": "Prove a clean build on a fresh checkout; capture compiler versions, build command, resulting artifact hash, and QEMU output.",
      "artifacts": "build/snarOS.img, Makefile, linker.ld, build/kernel.elf"
    },
    {
      "concept": "Firmware handoff and sector limits",
      "explanation": "Legacy BIOS places the boot sector at 0x7C00 in real mode. The first sector must fit in 512 bytes including the 0x55AA signature; BIOS disk services load additional sectors, with strict buffer and disk geometry considerations.",
      "verification": "Show the assembled 512-byte sector, signature bytes at offsets 510\u2013511, a successful disk-read trace, and a deliberately induced read failure.",
      "artifacts": "boot/boot.asm, build/boot.bin, build/snarOS.img"
    },
    {
      "concept": "CPU segmentation transition",
      "explanation": "Protected mode requires a valid GDT and a far jump after setting CR0.PE. Segment descriptors, selector values, interrupts and stack placement must agree; otherwise the CPU may fault and reset before any message appears.",
      "verification": "Capture GDB register values before and after the transition: CR0, CS, DS, SS and ESP; record QEMU boot output.",
      "artifacts": "boot/boot.asm, kernel/entry.asm"
    },
    {
      "concept": "Linking and VGA console",
      "explanation": "Freestanding C code must be linked at an address matching the bootloader\u2019s placement. The assembly entry calls kernel_main; early VGA text writes to a memory-mapped character buffer at 0xB8000 when VGA text mode is active.",
      "verification": "Prove the linked entry point, section addresses and captured QEMU kernel output. Save the build log and screen capture.",
      "artifacts": "kernel/entry.asm, kernel/kernel.c, linker.ld, build/kernel.elf"
    },
    {
      "concept": "Input pipeline versus terminal renderer",
      "explanation": "Keyboard input and terminal output are different layers: a PS/2 controller yields scan codes, a driver translates key state and the terminal presents characters and cursor changes. Existing source files do not prove that keyboard input works.",
      "verification": "Demonstrate typing letters, Shift, Backspace, Enter and held keys in QEMU; add bounds tests and a failure log.",
      "artifacts": "kernel/keyboard.c, kernel/keyboard.h, kernel/terminal.c, kernel/terminal.h"
    },
    {
      "concept": "Exceptions and IDT contract",
      "explanation": "The CPU uses the IDT to dispatch exceptions; some exception vectors push a hardware error code while others do not. Assembly stubs must preserve registers and construct a uniform trap frame for C handlers.",
      "verification": "Trigger divide-by-zero and invalid opcode; capture decoded vector, registers and an intentional fault without a triple fault.",
      "artifacts": "kernel/idt.*, kernel/isr.*, test logs (planned)"
    },
    {
      "concept": "External IRQ routing",
      "explanation": "The legacy PIC maps hardware IRQs onto interrupt vectors. The PIT generates periodic ticks, and IRQ1 can notify the keyboard handler; handlers must acknowledge the PIC and avoid long or blocking operations.",
      "verification": "Capture monotonic timer counts and typed characters arriving via IRQ1; test masking, EOI and repeated interrupts.",
      "artifacts": "kernel/pic.*, kernel/pit.*, kernel/irq.* (planned)"
    },
    {
      "concept": "Usable RAM is not a flat range",
      "explanation": "Physical memory contains usable areas and reserved holes. BIOS E820 discovery must occur in real mode before discarding firmware access; a frame allocator must never return kernel, MMIO or firmware-reserved pages.",
      "verification": "Publish an E820 dump and allocation bitmap; stress allocations and verify no returned frame intersects reserved regions.",
      "artifacts": "boot E820 handoff, memory map, physical allocator (planned)"
    },
    {
      "concept": "Translation and fault isolation",
      "explanation": "32-bit paging translates virtual addresses using page directory and tables. Mappings need deliberate user/supervisor and write protections, safe CR3/CR0 updates and controlled TLB invalidations.",
      "verification": "Demonstrate valid mapping, remapping, protected page faults, guard pages and a consistent diagnostic fault report.",
      "artifacts": "kernel/paging.*, kernel/pagefault.* (planned)"
    },
    {
      "concept": "Heap on top of pages",
      "explanation": "Dynamic kernel objects require allocation beyond stack/static storage. An allocator must preserve alignment, detect invalid frees and document behavior when memory is exhausted.",
      "verification": "Run deterministic allocate/free/reuse tests, canary checks, fragmentation reports and OOM recovery tests.",
      "artifacts": "kernel/heap.*, tests (planned)"
    },
    {
      "concept": "CPU state and synchronization",
      "explanation": "CPU features and execution state determine which instructions and task switching strategies are valid. TSS, CPUID, FPU state and atomic instructions need precise lifetime and privilege rules.",
      "verification": "Record CPUID output, TSS selector and FPU handling tests; verify critical-section behavior under interrupt pressure.",
      "artifacts": "kernel/cpu.*, kernel/tss.* (planned)"
    },
    {
      "concept": "From interrupt to scheduling",
      "explanation": "A scheduler stores each thread\u2019s execution context and chooses the next runnable thread; preemption occurs when a timer interrupt returns to a different stack and saved register set.",
      "verification": "Boot concurrent kernel threads, track context switches, sleep/wakeup and race regression tests.",
      "artifacts": "kernel/scheduler.*, kernel/context_switch.* (planned)"
    },
    {
      "concept": "Privilege boundary",
      "explanation": "Ring 3 code must not access kernel memory or execute privileged operations. A syscall ABI and validated copy-from-user boundary are prerequisites for a safe user program environment.",
      "verification": "Run an ELF user program that prints/exits; deliberately attempt privileged I/O and invalid syscall pointers.",
      "artifacts": "kernel/syscall.*, kernel/elf.*, userspace test (planned)"
    },
    {
      "concept": "Process lifetime and IPC",
      "explanation": "Processes own address spaces, handles and identifiers. Their creation, exit, waiting and messaging are state transitions that must release resources in all error paths.",
      "verification": "Exercise spawn/exit/wait, pipe exchanges, forced termination and leaked-resource checks.",
      "artifacts": "kernel/process.*, kernel/ipc.* (planned)"
    },
    {
      "concept": "Hardware abstraction boundaries",
      "explanation": "Drivers should implement structured interfaces rather than embedding raw I/O everywhere. Port I/O, MMIO, PCI enumeration, DMA restrictions and interrupt ownership must be explicit.",
      "verification": "Enumerate QEMU devices, show driver binding, demonstrate COM1 logging and report recoverable device faults.",
      "artifacts": "kernel/drivers/*, serial output (planned)"
    },
    {
      "concept": "Persistent storage chain",
      "explanation": "A storage stack spans controller discovery, block I/O, partition boundaries, caching, and filesystem parsing. Reads must validate lengths and offsets, while writes must protect against corruption and incomplete operations.",
      "verification": "Mount and enumerate a disposable virtual disk; compare known hashes and simulate I/O errors.",
      "artifacts": "kernel/block.*, disk tests (planned)"
    },
    {
      "concept": "Filesystems as contracts",
      "explanation": "A VFS separates path resolution and descriptors from on-disk formats. The same open/read/write API should work on different filesystem backends with consistent errors.",
      "verification": "Pass create/read/write/delete and reopen tests on ramfs; validate read-only and malformed-disk behavior.",
      "artifacts": "kernel/vfs.*, kernel/fs/* (planned)"
    },
    {
      "concept": "A runnable user environment",
      "explanation": "The C runtime, standard streams, process launching and a minimal shell turn a kernel into an interactive OS. Tokenization and argument passing should remain bounded and testable.",
      "verification": "Boot into a shell and run built-ins plus a standalone user program; document exit statuses and parsing failures.",
      "artifacts": "user/libc/*, user/shell/* (planned)"
    },
    {
      "concept": "Network packets and protocol state",
      "explanation": "Networking builds from NIC queues to Ethernet, ARP, IP and transport. Checksums, fragmentation rules, retransmission and untrusted packet length checks matter more than a glossy connection demo.",
      "verification": "Capture packets in QEMU, show ICMP responses, UDP datagrams and later a test TCP session under loss.",
      "artifacts": "kernel/net/*, pcap traces (planned)"
    },
    {
      "concept": "Threat model and validation",
      "explanation": "Kernel security starts with trust boundaries, input validation and enforceable memory permissions. A stated design goal is not a measured security property.",
      "verification": "Publish a threat model, isolation negative tests, fuzzing corpus summary and openly documented unresolved issues.",
      "artifacts": "docs/security.md, fuzz reports (planned)"
    },
    {
      "concept": "Tests as release evidence",
      "explanation": "A reproducible pipeline should compile, boot in headless QEMU, check serial output and fail on regressions. CI results and artifacts make engineering claims independently inspectable.",
      "verification": "Attach build logs, boot traces, checksums, test output and failing test examples to CI runs.",
      "artifacts": "tests/*, .github/workflows/* (planned)"
    },
    {
      "concept": "Multiple CPUs, shared data",
      "explanation": "SMP adds CPU startup, per-core queues and cross-core synchronization. TLB shootdowns, lock ordering and inter-processor interrupts introduce new correctness constraints.",
      "verification": "Demonstrate two virtual CPUs, per-core scheduling, stress tests and lock/latency traces.",
      "artifacts": "kernel/smp.*, ACPI/APIC tests (planned)"
    },
    {
      "concept": "Modern firmware and 64-bit ABI",
      "explanation": "UEFI boot and x86-64 long mode are separate architecture migrations, not automatic upgrades. Page-table topology, calling convention, pointer width and platform discovery must be revalidated.",
      "verification": "Boot experimental UEFI/x86-64 image in a supported VM and compare register/memory layouts against documented ABI tests.",
      "artifacts": "boot/uefi/*, arch/x86_64/* (planned)"
    },
    {
      "concept": "Rendering and interactive desktop",
      "explanation": "A GUI requires a framebuffer, input event routing, pixel buffers, clipping and eventual window management. A simulated website GUI is not evidence of an actual OS desktop.",
      "verification": "Capture in-guest framebuffer output, interactive pointer/keyboard behavior and repaint tests.",
      "artifacts": "kernel/gfx/*, user/desktop/* (planned)"
    },
    {
      "concept": "Distribution as a controlled workflow",
      "explanation": "Package installs, partitioning, signed updates and recovery involve irreversible state changes. Every write path needs a disposable-disk test and an explicit rollback policy.",
      "verification": "Publish test-only installer runs, update/rollback logs, integrity checks and a compatibility matrix.",
      "artifacts": "packages/*, installer/*, release manifests (planned)"
    },
    {
      "concept": "Reproducible public alpha",
      "explanation": "A release must match its published source, document licensing, known bugs and exact boot instructions. Status should remain experimental until tests support stronger claims.",
      "verification": "Attach tagged source, checksummed image, changelog, build recipe, CI results and known-issues report.",
      "artifacts": "release artifacts, LICENSE, CHANGELOG.md (planned)"
    }
  ],
  "documentedItems": {
    "0": [
      0,
      1,
      2,
      3,
      4,
      5
    ],
    "1": [
      0,
      2,
      3,
      4
    ],
    "2": [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "3": [
      0,
      1,
      3,
      4,
      5,
      6
    ],
    "4": [
      0,
      1
    ]
  },
  "historicalNotes": {
    "0": [
      "A cross-toolchain under WSL and QEMU were reported in earlier local build sessions.",
      "Makefile linker script and image were present in the listed project tree.",
      "No public CI build log, release checksum or clean-room reproduction is attached."
    ],
    "1": [
      "Earlier development notes describe INT 13h loading from sector 2 to 0x1000 and signature 0xAA55.",
      "No public hexdump or BIOS error-path recording has been attached."
    ],
    "2": [
      "Earlier development notes describe GDT selectors 0x08 and 0x10, CR0.PE, far jump and ESP 0x90000.",
      "No public GDB register dump or independently reproduced trace is attached."
    ],
    "3": [
      "Earlier QEMU sessions reported \u201csnarOS: Protected Mode!\u201d and \u201cHello from snarOS Kernel!\u201d.",
      "A past project tree listed kernel.elf and kernel.bin; current binary checksums are not published."
    ],
    "4": [
      "Project tree lists keyboard.c/h and terminal.c/h; existence alone is not a behavioral test.",
      "Keyboard input, scan-code correctness and input bounds are awaiting a fresh audit."
    ]
  },
  "statusMeanings": {
    "documented": "Historical implementation claim; must be backed by public source/build/test evidence before independently verifiable.",
    "pending": "No implementation has been reported or validated.",
    "review": "Source or implementation requires a new test."
  }
};
