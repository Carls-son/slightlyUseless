function calculateAge() {
    const age = document.getElementById("age").value;
    const button = document.querySelector(".button");
    const originalText = button.textContent;
    
    // Check if input is empty or not a valid number
    if (!age || age.trim() === "" || isNaN(age) || age <= 0) {
        alert("Please enter a valid age");
        return;
    }
    
    // Show initial loading state
    button.textContent = "Initializing...";
    button.disabled = true;
    button.style.backgroundColor = "#666";
    
    // First stage: Initializing
    setTimeout(() => {
        button.textContent = "Analyzing data...";
        
        // Second stage: Analyzing
        setTimeout(() => {
            button.textContent = "Running calculations...";
            
            // Third stage: Processing
            setTimeout(() => {
                button.textContent = "Carry the 2...";
                
                // Fourth stage: Final calculations
                setTimeout(() => {
                    button.textContent = "Finalizing results...";
                    
                    // Final stage: Complete
                    setTimeout(() => {
                        const result = "You are " + age + " years old!";
                        alert(result);
                        
                        // Reset button state
                        button.textContent = originalText;
                        button.disabled = false;
                        button.style.backgroundColor = "#000";
                    }, 1500); // Final stage
                }, 2000); // Fourth stage
            }, 2500); // Third stage
        }, 2000); // Second stage
    }, 1500); // First stage
}