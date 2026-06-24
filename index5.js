//Create custom error handling scenarios

class WeakPasswordError extends Error {
    constructor(message) {
        super(message)
        this.name = "WeakPasswordError"
    }
}

function registerUser(password) {
    try {
        if (password.length < 8) {
            throw new WeakPasswordError("Password must be at least 8 characters long")
        }
        console.log("Registration Successful")
    } catch (error) {
        console.log(error.name + ": " + error.message)
    } finally {
        console.log("Registration proceess completed")
    }
}
