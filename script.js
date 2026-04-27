function copyCode(elementId) {
    // Get the code element
    var codeElement = document.getElementById(elementId);
    
    // Create a temporary textarea to facilitate copying
    var textArea = document.createElement("textarea");
    textArea.value = codeElement.innerText;
    document.body.appendChild(textArea);
    
    // Select and copy
    textArea.select();
    try {
        document.execCommand('copy');
        
        // Visual feedback on button
        const btn = event.target;
        const originalText = btn.innerText;
        btn.innerText = "Copied!";
        btn.style.background = "#238636";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
        }, 2000);
        
    } catch (err) {
        console.error('Bura laga, copy nahi hua:', err);
    }
    
    // Clean up
    document.body.removeChild(textArea);
}
