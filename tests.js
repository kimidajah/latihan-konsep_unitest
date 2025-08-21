// Simple test framework
function test(name, testFunction) {
    try {
        testFunction();
        logTestResult(name, true);
    } catch (error) {
        logTestResult(name, false, error.message);
    }
}

function logTestResult(name, passed, message = '') {
    const testOutput = document.getElementById('test-output');
    const testElement = document.createElement('div');
    testElement.className = passed ? 'pass' : 'fail';
    const status = passed ? '✓ PASS' : '✗ FAIL';
    testElement.textContent = `${status}: ${name}`;
    
    if (!passed && message) {
        const errorMessage = document.createElement('div');
        errorMessage.className = 'error-message';
        errorMessage.textContent = `  → ${message}`;
        testElement.appendChild(errorMessage);
    }
    
    testOutput.appendChild(testElement);
}

// Test functions
function runTests() {
    const testOutput = document.getElementById('test-output');
    testOutput.innerHTML = ''; // Clear previous test results
    
    // Test add function
    test('adds 1 + 2 to equal 3', () => {
        const result = add(1, 2);
        if (result !== 3) {
            throw new Error(`Expected 3, but got ${result}`);
        }
    });
    
    test('adds -1 + 1 to equal 0', () => {
        const result = add(-1, 1);
        if (result !== 0) {
            throw new Error(`Expected 0, but got ${result}`);
        }
    });
    
    // Test subtract function
    test('subtracts 5 - 3 to equal 2', () => {
        const result = subtract(5, 3);
        if (result !== 2) {
            throw new Error(`Expected 2, but got ${result}`);
        }
    });
    
    // Test multiply function
    test('multiplies 3 * 4 to equal 12', () => {
        const result = multiply(3, 4);
        if (result !== 12) {
            throw new Error(`Expected 12, but got ${result}`);
        }
    });
    
    // Test divide function
    test('divides 10 / 2 to equal 5', () => {
        const result = divide(10, 2);
        if (result !== 5) {
            throw new Error(`Expected 5, but got ${result}`);
        }
    });
    
    test('throws error when dividing by zero', () => {
        let errorCaught = false;
        try {
            divide(10, 0);
        } catch (error) {
            errorCaught = true;
            if (error.message !== 'Division by zero') {
                throw new Error(`Expected 'Division by zero' error, but got '${error.message}'`);
            }
        }
        if (!errorCaught) {
            throw new Error('Expected an error when dividing by zero, but no error was thrown');
        }
    });
}
