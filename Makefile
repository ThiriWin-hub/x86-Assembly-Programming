ASM = nasm
CC = gcc
ASMFLAGS = -f elf -I$(SRC)/
CFLAGS = -m32

SRC = src
PROGRAMS = task1 task1_2 task2 task2_array task2_range

all: $(PROGRAMS)

$(SRC)/%.o: $(SRC)/%.asm
	$(ASM) $(ASMFLAGS) $< -o $@

$(SRC)/driver.o: $(SRC)/driver.c
	$(CC) $(CFLAGS) -c $< -o $@

$(PROGRAMS): %: $(SRC)/%.o $(SRC)/driver.o $(SRC)/asm_io.o
	$(CC) $(CFLAGS) $^ -o $@

clean:
	rm -f $(SRC)/*.o $(PROGRAMS)

.PHONY: all clean