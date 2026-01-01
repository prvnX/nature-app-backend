const axios = require('axios');

const testPlace = {
    name: 'Sigiriya',
    description: 'Ancient rock fortress',
    location: 'Dambulla, Sri Lanka',
    imageUrl: 'https://example.com/sigiriya.jpg'
};

const testApi = async () => {
    try {
        const response = await axios.post('http://localhost:5001/api/places', testPlace);
        console.log('Place created successfully:', response.data);
    } catch (error) {
        console.error('Error creating place:', error.message);
        if (error.response) {
            console.error('Data:', error.response.data);
            console.error('Status:', error.response.status);
        } else if (error.request) {
            console.error('No response received:', error.request);
        }
    }
};

testApi();
