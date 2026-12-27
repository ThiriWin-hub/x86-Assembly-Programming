
const terminal = document.getElementById("terminal");
const statusLabel = document.getElementById("status");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const clearButton = document.getElementById("clear-button");

const commandForm = document.getElementById("command-form");
const commandInput = document.getElementById("command-input");
const sendButton = document.getElementById("send-button");

const programButtons = document.querySelectorAll(".program-button");

const resources = {
    bios: "emulator/seabios.bin",
    vgaBios: "emulator/vgabios.bin",
    kernel: "linux/buildroot-bzimage68.bin",
    initrd: "linux/initramfs.cpio.gz"
};

let emulator = null;
let isReady = false;
let isStarting = false;

let bootOutput = "";
let pendingOutput = "";
let outputScheduled = false;

let resourcePromise = null;
let downloadedBytes = 0;
let completedFiles = 0;
let startupTimer = null;

const totalFiles = Object.keys(resources).length;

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


function displayDownloadProgress() {

    if (!isStarting) {
        return;
    }

    const downloadedMB = (
        downloadedBytes / 1000000
    ).toFixed(2);

    terminal.value =
        "Initialising x86 emulator...\n\n" +
        "Loading emulator resources...\n\n" +
        "Data loaded: " + downloadedMB + " MB\n" +
        "Files completed: " +
        completedFiles + " / " + totalFiles + "\n\n" +
        "Please wait while the required files load.";

    terminal.scrollTop = 0;

}


async function downloadResource(url, signal) {

    const response = await fetch(url, {

        cache: "default",
        signal: signal

    });

    if (!response.ok) {

        throw new Error(
            "Failed to load " + url +
            " (HTTP " + response.status + ")"
        );

    }

    let buffer;

    if (!response.body) {

        buffer = await response.arrayBuffer();

        downloadedBytes += buffer.byteLength;

    } else {

        const reader = response.body.getReader();
        const chunks = [];

        while (true) {

            const { done, value } = await reader.read();

            if (done) {
                break;
            }

            chunks.push(value);

            downloadedBytes += value.byteLength;

            displayDownloadProgress();

        }

        buffer = await new Blob(chunks).arrayBuffer();

    }

    completedFiles++;

    displayDownloadProgress();

    return buffer;

}


function prepareResources() {

    if (resourcePromise) {
        return resourcePromise;
    }

    downloadedBytes = 0;
    completedFiles = 0;

    const controller = new AbortController();

    const timeout = setTimeout(() => {

        controller.abort();

    }, 240000);

    resourcePromise = Promise.all(

        Object.entries(resources).map(

            async ([name, url]) => {

                const buffer = await downloadResource(
                    url,
                    controller.signal
                );

                return [name, buffer];

            }

        )

    ).then((entries) => {

        return Object.fromEntries(entries);

    }).catch((error) => {

        controller.abort();

        resourcePromise = null;

        throw error;

    }).finally(() => {

        clearTimeout(timeout);

    });

    return resourcePromise;

}


function displayWelcomeMessage() {

    clearTimeout(startupTimer);

    startupTimer = null;

    console.info(
        "Linux boot log:\n" + bootOutput
    );

    const welcomeMatch = bootOutput.match(
        /^=+\n[ \t]*x86 Assembly Programming/m
    );

    let welcomeOutput;

    if (welcomeMatch) {

        welcomeOutput = bootOutput.slice(
            welcomeMatch.index
        );

    } else {

        welcomeOutput = bootOutput;

    }

    welcomeOutput = welcomeOutput.replace(
        /^\/bin\/sh: can't access tty; job control turned off[ \t]*\n/gm,
        ""
    );

    pendingOutput = "";

    terminal.value = welcomeOutput;

    terminal.scrollTop = terminal.scrollHeight;

    isStarting = false;

    setStatus("Ready");

    setInputEnabled(true);

    commandInput.focus();

    bootOutput = "";

}


function handleStartupError(error) {

    clearTimeout(startupTimer);

    startupTimer = null;

    console.error(error);

    if (bootOutput) {

        console.info(
            "Linux boot log:\n" + bootOutput
        );

    }

    isStarting = false;

    setInputEnabled(false);

    setStatus("Error");

    const message = error.name === "AbortError"
        ? "The resource download timed out."
        : error.message;

    terminal.value =
        "Unable to start the x86 emulator.\n\n" +
        message + "\n\n" +
        "Please check your internet connection and " +
        (emulator
            ? "click Restart to try again."
            : "click Start Emulator to try again.");

    if (!emulator) {

        startButton.disabled = false;

    }

}


async function startEmulator() {

    if (emulator || isStarting) {
        return;
    }

    isStarting = true;

    terminal.value = "";
    pendingOutput = "";
    bootOutput = "";

    setInputEnabled(false);

    setStatus("Downloading...");

    startButton.disabled = true;

    try {

        const EmulatorClass =
            window.V86 || window.V86Starter;

        if (!EmulatorClass) {

            throw new Error(
                "v86 library could not be loaded."
            );

        }

        const resourceDownload = prepareResources();

        displayDownloadProgress();

        const files = await resourceDownload;

        setStatus("Booting Linux...");

        terminal.value =
            "Emulator resources loaded successfully.\n\n" +
            "Initialising x86 emulator...\n" +
            "Please wait while Linux starts.\n";

        startupTimer = setTimeout(() => {

            if (!isReady) {

                handleStartupError(
                    new Error("Linux startup timed out.")
                );

            }

        }, 180000);

        emulator = new EmulatorClass({

            wasm_path: "emulator/v86.wasm",

            memory_size: 512 * 1024 * 1024,

            vga_memory_size: 8 * 1024 * 1024,

            bios: {
                buffer: files.bios
            },

            vga_bios: {
                buffer: files.vgaBios
            },

            bzimage: {
                buffer: files.kernel
            },

            initrd: {
                buffer: files.initrd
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

                const character =
                    String.fromCharCode(byte);

                if (character === "\r") {
                    return;
                }

                if (!isReady) {

                    if (!isStarting) {
                        return;
                    }

                    bootOutput += character;

                    if (bootOutput.includes("assembly:~$")) {

                        displayWelcomeMessage();

                    }

                    return;

                }

                appendOutput(character);

            }

        );

    } catch (error) {

        handleStartupError(error);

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


// Prepare the resources in the background without
// starting the actual emulator.

function preloadResources() {

    if (isStarting || isReady) {
        return;
    }

    const connection = navigator.connection;

    // Avoid automatic large downloads on metered
    // or particularly slow connections when detected.

    if (
        connection &&
        (
            connection.saveData ||
            connection.effectiveType === "2g" ||
            connection.effectiveType === "slow-2g"
        )
    ) {
        return;
    }

    prepareResources().catch((error) => {

        console.warn(
            "Background preloading unsuccessful:",
            error
        );

    });

}


if (document.readyState === "complete") {

    setTimeout(preloadResources, 500);

} else {

    window.addEventListener("load", () => {

        setTimeout(preloadResources, 500);

    }, { once: true });

}
