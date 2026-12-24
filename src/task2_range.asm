%include "asm_io.inc"

segment .data
    msg db "The sum of the range is: ", 0
    start_msg db "Enter the start of the range (1-100): ", 0
    end_msg db "Enter the end of the range (1-100): ", 0
    error_msg db "Error: Invalid range. Please enter numbers between 1 and 100 in ascending order.", 0 

segment .bss
    numbers resd 100
    result resd 1
    start_num resd 1
    end_num resd 1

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

    mov eax, start_msg
    call print_string
    call read_int
    mov [start_num], eax

    mov eax, end_msg
    call print_string
    call read_int
    mov [end_num], eax

    mov eax, [start_num]
    cmp eax, 1
    jl invalid_range

    mov ebx, [end_num]
    cmp ebx, 100
    jg invalid_range

    cmp eax, ebx
    jg invalid_range

    mov esi, [start_num]
    dec esi

    mov ecx, [end_num]
    sub ecx, [start_num]
    inc ecx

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

finish:
    popa
    mov eax, 0
    ret

invalid_range:
    mov eax, error_msg
    call print_string
    call print_nl
    jmp finish
