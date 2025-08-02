// DOM elements
const jsonInput = document.getElementById('jsonInput');
const lintButton = document.getElementById('lintButton');
const beautifyButton = document.getElementById('beautifyButton');
const clearButton = document.getElementById('clearButton');
const copyButton = document.getElementById('copyButton');
const downloadButton = document.getElementById('downloadButton');
const resultDiv = document.getElementById('result');

// Sample JSON data
const sampleData = {
    simple: '{"name": "John Doe", "age": 30, "email": "john@example.com", "active": true}',
    nested: '{"user": {"name": "Alice", "profile": {"age": 25, "city": "New York"}}, "settings": {"theme": "dark", "notifications": true}}',
    array: '{"fruits": ["apple", "banana", "orange"], "numbers": [1, 2, 3, 4, 5], "nested": [{"id": 1, "name": "Item 1"}, {"id": 2, "name": "Item 2"}]}',
    complex: '{"api": {"version": "1.0", "endpoints": [{"path": "/users", "method": "GET"}, {"path": "/posts", "method": "POST"}]}, "config": {"debug": false, "timeout": 5000, "features": {"caching": true, "compression": false}}}'
};

function loadSample(type) {
    jsonInput.value = sampleData[type];
    showResult('Sample JSON loaded! 📄', 'info');
}

function displayResult(message, type) {
    resultDiv.className = 'result-area';
    resultDiv.classList.add(type);
    resultDiv.innerHTML = `<div class="result-message">${message}</div>`;
}

function showResult(message, type) {
    displayResult(message, type);
    resultDiv.style.animation = 'none';
    resultDiv.offsetHeight;
    resultDiv.style.animation = 'fadeIn 0.5s ease';
}

function setButtonLoading(button, isLoading) {
    const buttonText = button.querySelector('[id$="ButtonText"]');
    const buttonLoading = button.querySelector('[id$="ButtonLoading"]');
    
    if (isLoading) {
        button.disabled = true;
        buttonText.style.display = 'none';
        buttonLoading.style.display = 'inline-block';
    } else {
        button.disabled = false;
        buttonText.style.display = 'inline';
        buttonLoading.style.display = 'none';
    }
}

// Validate JSON
lintButton.addEventListener('click', async () => {
    const jsonString = jsonInput.value.trim();
    
    if (!jsonString) {
        showResult('🔍 No JSON content available to validate. Please enter some JSON first.', 'info');
        return;
    }

    setButtonLoading(lintButton, true);
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        JSON.parse(jsonString);
        showResult('✅ JSON is valid! Your JSON syntax is correct.', 'success');
    } catch (error) {
        showResult(`❌ JSON is invalid: ${error.message}`, 'error');
    } finally {
        setButtonLoading(lintButton, false);
    }
});

// Beautify JSON
beautifyButton.addEventListener('click', async () => {
    const jsonString = jsonInput.value.trim();

    if (!jsonString) {
        showResult('✨ No JSON content available to beautify. Please enter some JSON first.', 'info');
        return;
    }

    setButtonLoading(beautifyButton, true);
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        const parsedJson = JSON.parse(jsonString);
        const beautifiedJson = JSON.stringify(parsedJson, null, 2);
        jsonInput.value = beautifiedJson;
        showResult('✨ JSON beautified successfully! Your JSON is now properly formatted.', 'success');
    } catch (error) {
        showResult(`❌ Cannot beautify: JSON is invalid. Error: ${error.message}`, 'error');
    } finally {
        setButtonLoading(beautifyButton, false);
    }
});

// Clear content
clearButton.addEventListener('click', () => {
    const currentContent = jsonInput.value.trim();
    
    if (!currentContent) {
        showResult('🗑️ No content available to clear. The text area is already empty.', 'info');
        return;
    }
    
    jsonInput.value = '';
    showResult('🗑️ All content cleared! Ready for new JSON input.', 'success');
});

// Copy to clipboard
copyButton.addEventListener('click', async () => {
    const textToCopy = jsonInput.value.trim();
    
    if (!textToCopy) {
        showResult('📋 No JSON content available to copy. Please enter some JSON first.', 'info');
        return;
    }

    try {
        await navigator.clipboard.writeText(textToCopy);
        showResult('📋 JSON copied to clipboard successfully!', 'success');
    } catch (error) {
        showResult('❌ Failed to copy to clipboard. Please try again.', 'error');
    }
});

// Download JSON file
downloadButton.addEventListener('click', () => {
    const textToDownload = jsonInput.value.trim();
    
    if (!textToDownload) {
        showResult('💾 No JSON content available to download. Please enter some JSON first.', 'info');
        return;
    }

    try {
        const blob = new Blob([textToDownload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        a.download = `json-data-${timestamp}.json`;
        
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showResult('💾 JSON downloaded successfully!', 'success');
    } catch (error) {
        showResult('❌ Failed to download file. Please try again.', 'error');
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'Enter':
                e.preventDefault();
                if (e.shiftKey) {
                    beautifyButton.click();
                } else {
                    lintButton.click();
                }
                break;
            case 'l':
                e.preventDefault();
                lintButton.click();
                break;
            case 'b':
                e.preventDefault();
                beautifyButton.click();
                break;
            case 'c':
                e.preventDefault();
                copyButton.click();
                break;
            case 'd':
                e.preventDefault();
                downloadButton.click();
                break;
        }
    }
});

// Auto-focus on input when page loads
document.addEventListener('DOMContentLoaded', () => {
    jsonInput.focus();
}); 