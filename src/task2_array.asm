%include "asm_io.inc"

segment .data
    msg db "The sum of the array is: ", 0

segment .bss
    numbers resd 100
    result resd 1

segment .text
    global asm_main

asm_main:
    pusha

    mov ecx, 100
    mov esi, 0
    mov eax, 1

fill_array:
    mov [numbers + esi*4], eax
    inc eax
    inc esi
    loop fill_array

    mov ecx, 100
    mov esi, 0
    mov ebx, 0

sum_array:
    add ebx, [numbers + esi*4]
    inc esi
    loop sum_array

    mov [result], ebx

    mov eax, msg
    call print_string

    mov eax, [result]
    call print_int
    call print_nl

    popa
    mov eax, 0
    ret