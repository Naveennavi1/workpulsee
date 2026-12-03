// ==========================================
// FETCH RANDOM QUOTE
// ==========================================

export async function getRandomQuote() {

    try {

        // Send request to API
        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );


        // Check API response
        if (!response.ok) {

            throw new Error("Failed to fetch quote");

        }


        // Convert response into JSON
        const data = await response.json();


        // Return quote details
        return {
            quote: data.quote,
            author: data.author
        };


    }

    catch (error) {

        console.error("Quote API Error:", error);

        throw error;

    }

}