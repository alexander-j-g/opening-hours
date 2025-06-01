// Add the image to the Beautiful Cellar space
      console.log('Updating space with ID:', beautifulCellarSpace.id);
      console.log('Adding image path: /DSC05806-small.jpeg');

      const updateResponse = await fetch(`http://localhost:5000/api/spaces/${beautifulCellarSpace.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: ['/DSC05806-small.jpeg']
        }),
      });

      console.log('Update response status:', updateResponse.status);
      console.log('Update response headers:', Object.fromEntries(updateResponse.headers));