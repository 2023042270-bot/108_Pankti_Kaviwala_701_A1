// Display global object information
console.log("Current Directory:", __dirname);
console.log("Current File:", __filename);

// Using global functions
console.log("Process ID:", process.pid);
console.log("Node Version:", process.version);

// Read command-line arguments
console.log("\nCommand Line Arguments:");

const args = process.argv.slice(2);

if (args.length === 0) {
    console.log("No arguments passed.");
} else {
    args.forEach((arg, index) => {
        console.log(`Argument ${index + 1}: ${arg}`);
    });
}