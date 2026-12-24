# x86 Assembly Programming

A collection of five programs developed using 32-bit x86 Assembly
(NASM) and C, exploring low-level programming, memory operations,
arithmetic, loops, conditional statements and array manipulation.

## Project Overview

This project was originally developed as part of the Operating
Systems module at UWE Bristol.

The programs demonstrate fundamental assembly programming concepts
and integration between Assembly and C.

## Technologies Used

- x86 Assembly (32-bit)
- NASM
- C
- GCC
- GNU Make
- Linux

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
├── .gitignore
├── Makefile
└── README.md
```

## Programs

### 1. Integer Addition

**Source file:** `src/task1.asm`

Performs integer addition using two predefined values stored
in memory.

The program demonstrates register operations, arithmetic
instructions and integer output.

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

Demonstrates character input, loops, conditional branching
and input validation.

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

Demonstrates array indexing, memory allocation, register
usage and iterative arithmetic.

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

Allows users to select a range of integers between 1 and
100 and calculates the sum of the selected values.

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

## Getting Started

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

Open a terminal in the project root directory and run:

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

## Learning Outcomes

Through this project, I developed practical experience
in low-level programming and gained a deeper understanding
of how software interacts with processor registers,
memory and machine-level instructions.

I also strengthened my understanding of debugging,
input validation, program control flow and automated
build processes.

## Acknowledgements

Originally developed as part of the Operating Systems
module at the University of the West of England (UWE Bristol).

The project uses Assembly I/O support routines provided
as part of the module's learning materials.

## Author

**Thiri Win**

Computer Science Student | UWE Bristol

- Portfolio: https://portfolio.thiri.net
- GitHub: https://github.com/ThiriWin-hub