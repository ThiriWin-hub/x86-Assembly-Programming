%include "asm_io.inc"

segment .data
    msg1 db "Enter your name: ", 0
    msg2 db "How many times (51-99)? ", 0
    welcome db "Welcome, ", 0
    error_msg db "Error: Number must be between 51 and 99.", 0

segment .bss
    name resb 100
    count resd 1

segment .text
    global asm_main

asm_main:
    pusha

    mov eax, msg1
    call print_string

    mov edi, name

read_name:
    call read_char
    cmp al, 10
    je name_done

    mov [edi], al
    inc edi
    cmp edi, name + 99
    jb read_name

name_done:
    mov byte [edi], 0

    mov eax, msg2
    call print_string

    call read_int
    mov [count], eax

    cmp eax, 50
    jle invalid_count

    cmp eax, 100
    jge invalid_count

    mov esi, [count]

welcome_loop:
    mov eax, welcome
    call print_string

    mov eax, name
    call print_string
    call print_nl

    dec esi
    jnz welcome_loop

    jmp finish

invalid_count:
    mov eax, error_msg
    call print_string
    call print_nl

finish:
    popa
    mov eax, 0
    ret