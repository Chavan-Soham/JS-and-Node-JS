function commandLineArgs() {
    let args = process.argv.slice(2) 
    // The process.argv property returns an array containing the command-line arguments passed when the Node.js process was launched.
    console.log(args)
}

commandLineArgs()

// Launching the Node.js process = starting Node.js to run your JS file
// The operating system creates a new process (a running program in memory)
// The Node.js runtime loads your file.
// Node interprets/compiles the JS code and executes it.
// That process lives until: your code execution finishes OR manually killed using CRTL + C