async function registerUser() {
    try {
      let response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // Tells server we're sending JSON
        },
        body: JSON.stringify({
         userId:11,
         id:1,
         title:"savi",
         body:"hey good morning"
        }),
      });
  
      // Check if response is OK (status 200-299)
      if (!response.ok) {
        throw new Error("Failed to register user");
      }
  
      let data = await response.json(); // Convert response to JSON
      
      console.log("User Registered Successfully:", data);

    } catch (error) {
      console.error("Error:", error);
    }
  }
  
  // Call the function
  registerUser();
  