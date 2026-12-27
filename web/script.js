const terminal = document.getElementById("terminal");
const statusLabel = document.getElementById("status");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const clearButton = document.getElementById("clear-button");

const commandForm = document.getElementById("command-form");
const commandInput = document.getElementById("command-input");
const sendButton = document.getElementById("send-button");

const programButtons = document.querySelectorAll(".program-button");

let emulator = null;
let isReady = false;
let bootOutput = "";
let pendingOutput = "";
let outputScheduled = false;

terminal.value = "x86 Assembly Programming\n";
terminal.value += "Click Start Emulator to begin.\n";

function setStatus(message) {
    statusLabel.textContent = message;
}

function setInputEnabled(enabled) {
    isReady = enabled;

    commandInput.disabled = !enabled;
    sendButton.disabled = !enabled;

    programButtons.forEach((button) => {
        button.disabled = !enabled;
    });
}

function appendOutput(text) {
    pendingOutput += text;

    if (outputScheduled) {
        return;
    }

    outputScheduled = true;

    requestAnimationFrame(() => {
        terminal.value += pendingOutput;
        pendingOutput = "";
        outputScheduled = false;

        terminal.scrollTop = terminal.scrollHeight;
    });
}

function displayWelcomeMessage() {

    // Preserve the original Linux boot messages
    // in the browser console for debugging.
    console.info("Linux boot log:\n" + bootOutput);

    // Find the beginning of the real welcome message.
    const welcomeMatch = bootOutput.match(
        /^=+\n[ \t]*x86 Assembly Programming/m
    );

    let welcomeOutput;

    if (welcomeMatch) {
        welcomeOutput = bootOutput.slice(welcomeMatch.index);
    } else {
        // Preserve the original output if the banner
        // cannot be located.
        welcomeOutput = bootOutput;
    }

    // Hide the non-essential shell warning.
    welcomeOutput = welcomeOutput.replace(
        /^\/bin\/sh: can't access tty; job control turned off[ \t]*\n/gm,
        ""
    );

    // Replace the temporary loading message.
    pendingOutput = "";
    terminal.value = welcomeOutput;

    terminal.scrollTop = terminal.scrollHeight;

    setStatus("Ready");
    setInputEnabled(true);
    commandInput.focus();

    bootOutput = "";
}

function startEmulator() {

    if (emulator) {
        return;
    }

    terminal.value = "";
    pendingOutput = "";
    bootOutput = "";

    setInputEnabled(false);
    setStatus("Booting Linux...");

    startButton.disabled = true;

    appendOutput("Initialising x86 emulator...\n");
    appendOutput("Please wait while Linux starts.\n\n");

    try {

        const EmulatorClass = window.V86 || window.V86Starter;

        if (!EmulatorClass) {
            throw new Error(
                "v86 library could not be loaded."
            );
        }

        emulator = new EmulatorClass({

            wasm_path: "emulator/v86.wasm",

            memory_size: 512 * 1024 * 1024,

            vga_memory_size: 8 * 1024 * 1024,

            bios: {
                url: "emulator/seabios.bin"
            },

            vga_bios: {
                url: "emulator/vgabios.bin"
            },

            bzimage: {
                url: "linux/buildroot-bzimage68.bin"
            },

            initrd: {
                url: "linux/initramfs.cpio.gz"
            },

            cmdline:
                "console=ttyS0,115200 " +
                "earlyprintk=serial,ttyS0,115200 " +
                "rdinit=/init loglevel=4",

            autostart: true,

            disable_keyboard: true,
            disable_mouse: true

        });

        emulator.add_listener(
            "serial0-output-byte",
            (byte) => {

                const character = String.fromCharCode(byte);

                if (character === "\r") {
                    return;
                }

                // Collect Linux boot messages without
                // displaying them in the terminal.
                if (!isReady) {

                    bootOutput += character;

                    // Wait until the actual Linux shell
                    // is ready to accept commands.
                    if (bootOutput.includes("assembly:~$")) {
                        displayWelcomeMessage();
                    }

                    return;
                }

                // Display all normal program output
                // after Linux has started.
                appendOutput(character);
            }
        );

    } catch (error) {

        console.error(error);

        appendOutput(
            "\nError: " + error.message + "\n"
        );

        setStatus("Error");
        setInputEnabled(false);

        startButton.disabled = false;
        emulator = null;
    }
}

function sendCommand(command) {

    if (!emulator || !isReady) {
        return;
    }

    emulator.serial0_send(command + "\n");

    commandInput.value = "";
    commandInput.focus();
}

startButton.addEventListener(
    "click",
    startEmulator
);

restartButton.addEventListener("click", () => {
    window.location.reload();
});

clearButton.addEventListener("click", () => {

    terminal.value = "";
    pendingOutput = "";

});

commandForm.addEventListener("submit", (event) => {

    event.preventDefault();

    sendCommand(commandInput.value);

});

programButtons.forEach((button) => {

    button.addEventListener("click", () => {

        sendCommand(button.dataset.command);

    });

});

setInputEnabled(false);