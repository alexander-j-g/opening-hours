
const fetch = require('node-fetch');

async function updateBeautifulCellar() {
  try {
    // Get all spaces to find Beautiful Cellar
    console.log('Fetching spaces from server...');
    const spacesResponse = await fetch('http://0.0.0.0:5000/api/spaces');
    
    if (!spacesResponse.ok) {
      console.log('Failed to fetch spaces:', spacesResponse.status, spacesResponse.statusText);
      return;
    }
    
    const spaces = await spacesResponse.json();
    console.log('Found', spaces.length, 'spaces');
    console.log('Space names:', spaces.map(s => s.name));
    
    const beautifulCellar = spaces.find(space => space.name === 'Beautiful Cellar');
    
    if (!beautifulCellar) {
      console.log('Beautiful Cellar space not found. Available spaces:');
      spaces.forEach(space => console.log(`- ${space.name}`));
      
      // Let's create the Beautiful Cellar space first
      console.log('Creating Beautiful Cellar space...');
      const createResponse = await fetch('http://0.0.0.0:5000/api/spaces', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Beautiful Cellar',
          address: 'Kellergasse 15, 1010 Wien',
          lat: '48.2082',
          lng: '16.3738',
          description: 'A beautiful historic cellar space perfect for intimate events and wine tastings.',
          availability: {
            dates: ['2024-01-15', '2024-01-16', '2024-01-17'],
            hours: '18:00-23:00'
          },
          categories: {
            powerSupply: 'standard',
            waterAccess: 'basic-tap',
            internetConnectivity: 'basic-wifi',
            heatingCooling: 'basic',
            flooringType: 'stone',
            loadingAccess: 'stairs-only',
            layout: 'divided-rooms',
            privacyLevel: 'private',
            acousticProperties: 'echo-prone',
            noiseLevel: 'moderate',
            foodPreparation: 'basic-prep',
            publicAccess: 'private-events-only',
            assemblyWork: 'none',
            parking: 'street',
            security: 'basic-locks',
            storage: 'minimal',
            wasteDisposal: 'standard-bins'
          }
        })
      });

      if (!createResponse.ok) {
        console.log('Failed to create Beautiful Cellar space:', await createResponse.text());
        return;
      }

      const newSpace = await createResponse.json();
      console.log('Created Beautiful Cellar space with ID:', newSpace.id);
      
      // Now update it with the image
      const updateResponse = await fetch(`http://0.0.0.0:5000/api/spaces/${newSpace.id}/images`, {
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
        console.log('Failed to add image:', await updateResponse.text());
      }
      return;
    }
    
    console.log('Found Beautiful Cellar space with ID:', beautifulCellar.id);
    
    // Update the space with the new image
    const updateResponse = await fetch(`http://0.0.0.0:5000/api/spaces/${beautifulCellar.id}/images`, {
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
