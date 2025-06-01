
const fetch = require('node-fetch');

async function updateBeautifulCellar() {
  try {
    // Get all spaces to find Beautiful Cellar
    const spacesResponse = await fetch('http://localhost:5000/api/spaces');
    const spaces = await spacesResponse.json();
    
    const beautifulCellar = spaces.find(space => space.name === 'Beautiful Cellar');
    
    if (!beautifulCellar) {
      console.log('Beautiful Cellar space not found');
      return;
    }
    
    console.log('Found Beautiful Cellar space with ID:', beautifulCellar.id);
    
    // Update the space with the new image
    const updateResponse = await fetch(`http://localhost:5000/api/spaces/${beautifulCellar.id}/images`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageUrl: '/DSC05806-small.jpeg'
      })
    });
    
    if (updateResponse.ok) {
      const updatedSpace = await updateResponse.json();
      console.log('Successfully added image to Beautiful Cellar space');
      console.log('Updated images:', updatedSpace.images);
    } else {
      console.log('Failed to update space:', await updateResponse.text());
    }
  } catch (error) {
    console.error('Error updating Beautiful Cellar space:', error);
  }
}

updateBeautifulCellar();
