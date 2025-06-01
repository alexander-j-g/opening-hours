
const fetch = require('node-fetch');

const spaceSizes = {
  1: "85", // Creative Studio Naschmarkt
  2: "200", // Warehouse Prater  
  3: "45", // Meeting Room Stephansplatz
  4: "120", // Art Gallery Museumsquartier
  5: "65", // Workshop Space Mariahilf
  6: "150", // Conference Center Schönbrunn
  7: "80", // Rooftop Terrace Innere Stadt
  8: "75", // Dance Studio Leopoldstadt
  9: "90", // Coworking Space Wieden
  10: "180", // Event Hall Alsergrund
  12: "36" // Beautiful Cellar
};

async function updateSpacesWithSize() {
  try {
    console.log('Fetching spaces from server...');
    const response = await fetch('http://localhost:5000/api/spaces');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const spaces = await response.json();
    console.log(`Found ${spaces.length} spaces`);

    for (const space of spaces) {
      const size = spaceSizes[space.id];
      if (size) {
        console.log(`Updating space ${space.id} (${space.name}) with size: ${size} sqm`);
        
        const updateResponse = await fetch(`http://localhost:5000/api/spaces/${space.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            categories: {
              ...space.categories,
              size: size
            }
          }),
        });

        if (updateResponse.ok) {
          console.log(`✓ Successfully updated space ${space.id}`);
        } else {
          const errorText = await updateResponse.text();
          console.log(`✗ Failed to update space ${space.id}: ${errorText}`);
        }
      }
    }

    console.log('Done updating spaces with size information');
  } catch (error) {
    console.error('Error updating spaces:', error);
  }
}

updateSpacesWithSize();
