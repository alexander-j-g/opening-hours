
// Script to hide spaces 1-10 by setting isVisible to false

async function hideSpaces() {
  try {
    console.log('Hiding spaces 1-10...');
    
    for (let spaceId = 1; spaceId <= 10; spaceId++) {
      console.log(`Hiding space ${spaceId}...`);
      
      const updateResponse = await fetch(`http://localhost:5000/api/spaces/${spaceId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          isVisible: false
        }),
      });

      if (updateResponse.ok) {
        console.log(`✓ Successfully hid space ${spaceId}`);
      } else {
        const errorText = await updateResponse.text();
        console.log(`✗ Failed to hide space ${spaceId}: ${errorText}`);
      }
    }

    console.log('Done hiding spaces 1-10');
  } catch (error) {
    console.error('Error hiding spaces:', error);
  }
}

hideSpaces();
