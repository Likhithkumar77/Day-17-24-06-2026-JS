//Implement try, catch, finally, and throw statements.

function checkAge(age){
    try {
        if (age < 18) {
            throw "you must be 18 or Older."
        }
        console.log("Access granted")
    } 
    catch (error) {
        console.log("Error: " + error)
    }
    finally{
        console.log("Age verification completed")
    }
}
checkAge(16)