
# x86 Assembly Programming

An interactive x86 Assembly programming project combining
low-level programming with a browser-based Linux emulation
environment.

The project contains five programs developed using 32-bit
x86 Assembly (NASM) and C, exploring arithmetic, memory
operations, loops, conditional statements, input validation
and array manipulation.

## Project Overview

Originally developed as part of the Operating Systems
module at the University of the West of England (UWE Bristol).

The project has been extended into an interactive web
application that allows users to execute compiled Assembly
programs directly within a web browser using an emulated
Linux environment.

## Interactive Web Application

The browser-based interface includes:

- Interactive Assembly terminal
- Five executable Assembly programs
- User input and command execution
- Start Emulator button
- Restart and Clear functionality
- Emulator status indicator
- Responsive desktop, tablet and mobile layouts

The application uses v86 and WebAssembly to emulate an
x86 computer running Linux inside the browser.

No separate application backend is required.

## Technologies Used

### Systems Programming

- x86 Assembly (32-bit)
- NASM
- C
- GCC
- GNU Make

### Emulation Environment

- Linux
- BusyBox
- WebAssembly
- v86
- SeaBIOS

### Web Development

- HTML5
- CSS3
- JavaScript
- Responsive Web Design

## Project Structure

```text
x86-Assembly-Programming/
├── src/
│   ├── asm_io.asm
│   ├── asm_io.inc
│   ├── driver.c
│   ├── task1.asm
│   ├── task1_2.asm
│   ├── task2.asm
│   ├── task2_array.asm
│   └── task2_range.asm
├── scripts/
│   └── init
├── licenses/
│   ├── SHA256SUMS.txt
│   └── THIRD_PARTY.md
├── web/
│   ├── emulator/
│   │   ├── libv86.js
│   │   ├── seabios.bin
│   │   ├── v86.wasm
│   │   └── vgabios.bin
│   ├── linux/
│   │   ├── buildroot-bzimage68.bin
│   │   └── initramfs.cpio.gz
│   ├── index.html
│   ├── script.js
│   └── style.css
├── .gitignore
├── Makefile
└── README.md
```

The structure above shows the main source files and local
runtime assets. Intermediate build files are excluded.

## Programs

### 1. Integer Addition

**Source file:** `src/task1.asm`

Performs integer addition using two predefined values
stored in memory.

Demonstrates register operations, arithmetic instructions
and integer output.

**Run:**

```bash
./task1
```

**Expected output:**

```text
21
```

### 2. Interactive Integer Addition

**Source file:** `src/task1_2.asm`

Allows users to enter two integers through the terminal
and calculates their sum.

**Run:**

```bash
./task1_2
```

**Example output:**

```text
Enter a number: 10
Enter a number: 20
The sum of 10 and 20 is: 30
```

### 3. Welcome Message Generator

**Source file:** `src/task2.asm`

Accepts a user's name and a repetition count between
51 and 99.

Demonstrates character input, loops, conditional
branching and input validation.

**Run:**

```bash
./task2
```

**Example output:**

```text
Enter your name: Alex
How many times (51-99)? 51
Welcome, Alex
Welcome, Alex
...
```

The welcome message is repeated 51 times.

**Invalid input example:**

```text
Enter your name: Alex
How many times (51-99)? 100
Error: Number must be between 51 and 99.
```

### 4. Array Summation

**Source file:** `src/task2_array.asm`

Initialises an array containing integers from 1 to 100
and calculates the sum of all elements.

Demonstrates array indexing, memory allocation,
register usage and iterative arithmetic.

**Run:**

```bash
./task2_array
```

**Expected output:**

```text
The sum of the array is: 5050
```

### 5. Range Summation

**Source file:** `src/task2_range.asm`

Allows users to select a range of integers between
1 and 100 and calculates the sum of the selected values.

The program validates the input range before performing
the calculation.

**Run:**

```bash
./task2_range
```

**Example output:**

```text
Enter the start of the range (1-100): 10
Enter the end of the range (1-100): 20
The sum of the range is: 165
```

**Invalid input example:**

```text
Enter the start of the range (1-100): 30
Enter the end of the range (1-100): 10
Error: Invalid range. Please enter numbers between 1 and 100 in ascending order.
```

## Running the Web Application Locally

The emulator runtime files must already be available
inside the web directory.

From the project root directory, start a local HTTP server:

```bash
python3 -m http.server 8080 --directory web
```

Open the following address in a web browser:

```text
http://localhost:8080
```

### Using the Interactive Emulator

1. Click Start Emulator.
2. Wait for the Linux environment to initialise.
3. Wait until the status changes to Ready.
4. Select one of the available Assembly programs.
5. Enter any required input using the command field.
6. View the program output in the Assembly terminal.

The initial emulator startup may take approximately
one to two minutes, depending on device performance
and network speed.

### Terminal Commands

The following commands can also be entered manually
inside the browser terminal:

```text
task1
task1_2
task2
task2_array
task2_range
```

### Emulator Controls

- Start Emulator: Initialises the Linux environment.
- Restart: Resets the emulator and reloads the application.
- Clear: Clears the displayed terminal output.
- Send: Submits commands or program input.

## Building the Original Assembly Programs

### Requirements

- Linux or a compatible Linux environment
- NASM assembler
- GCC with 32-bit compilation support
- GNU Make

### Install Dependencies

On Ubuntu or Debian-based Linux distributions:

```bash
sudo apt update
sudo apt install nasm gcc gcc-multilib make
```

### Build the Programs

From the project root directory, run:

```bash
make
```

The Makefile automatically assembles the source files,
compiles the C driver and links the object files to
generate five executable programs.

### Run the Programs

```bash
./task1
./task1_2
./task2
./task2_array
./task2_range
```

### Clean Build Files

```bash
make clean
```

### Rebuild

```bash
make clean
make
```

These commands rebuild the native executables.
They do not automatically regenerate the browser's
Linux initramfs image.

## Technical Concepts

- CPU registers and register operations
- Integer arithmetic
- Memory allocation and addressing
- Data and BSS segments
- Conditional branching
- Loops and iteration
- Array initialisation and indexing
- Input validation
- Assembly and C integration
- Automated compilation and linking
- Linux boot environments
- Serial terminal communication
- Browser-based CPU emulation
- WebAssembly integration
- Responsive web development

## Learning Outcomes

Through this project, I developed practical experience
in low-level programming and gained a deeper understanding
of how software interacts with processor registers,
memory and machine-level instructions.

I also strengthened my understanding of debugging,
input validation, program control flow and automated
build processes.

Extending the project into a browser-based application
allowed me to explore Linux emulation, WebAssembly,
serial communication and the integration of systems
programming with modern web technologies.

## Third-Party Components

This project uses third-party software, including:

- v86
- Linux Kernel 6.8.12
- BusyBox 1.21.1
- SeaBIOS

Component information and local file checksums are
documented in:

- `licenses/THIRD_PARTY.md`
- `licenses/SHA256SUMS.txt`

Third-party software remains subject to its respective
licences and copyright notices.

Public redistribution is pending verification of the
applicable licence and corresponding source requirements.

## Acknowledgements

Originally developed as part of the Operating Systems
module at the University of the West of England
(UWE Bristol).

The project uses Assembly I/O support routines provided
as part of the module's learning materials.

The browser-based environment uses existing open-source
emulation and Linux technologies.

## Author

**Thiri Win**

Computer Science Student | UWE Bristol

- Portfolio: https://portfolio.thiri.net
- GitHub: https://github.com/ThiriWin-hub
- Email: thiriwin.work@gmail.com
