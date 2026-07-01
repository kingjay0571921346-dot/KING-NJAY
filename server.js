const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/ussd', (req, res) => {
    const { text, phoneNumber } = req.body;
    let response = '';

    // Split text by '*' to track what step the user is on
    const steps = text.split('*');

    if (text === '') {
        // Main Menu
        response = CON Welcome to King Jay Data Hub!\nSelect Network:\n1. MTN\n2. Telecel\n3. AT;
    } 
    else if (steps.length === 1) {
        // Step 2: Choosing the data package based on network
        const networkChoice = steps[0];
        if (networkChoice === '1') {
            response = `CON Select MTN Package:
1.1GB @ GHS 6.00
2.5GB @ GHS 25.00
3. 10GB @ GHS 48.00`;
        } else if (networkChoice === '2' || networkChoice === '3') {
            response = CON Select Package:\n1. 2GB @ GHS 10.00\n2. 5GB @ GHS 22.00;
        } else {
            response = END Invalid selection.;
        }
    } 
    else if (steps.length === 2) {
        // Step 3: Asking for the target phone number
        response = CON Enter the recipient's phone number:;
    } 
    else if (steps.length === 3) {
        // Step 4: Finalize & Trigger Processing
        const network = steps[0] === '1' ? 'MTN' : 'Other';
        const packageChoice = steps[1];
        const targetNumber = steps[2];

        let price = '0.00';
        if (steps[0] === '1' && packageChoice === '1') price = '6.00';
        if (steps[0] === '1' && packageChoice === '2') price = '25.00';
        if (steps[0] === '1' && packageChoice === '3') price = '48.00';

        // NOTE: This is where you would call an API (like Hubtel or Paystack) 
        // to send an actual MoMo push prompt to the user's phone.
        
        response = `END Processing GHS {price} payment for ${targetNumber}. Please watch for the MoMo PIN prompt!`;
    }

    res.set('Content-Type', 'text/plain');
    res.status(200).send(response);
});

app.listen(3000, () => console.log('King Jay Data Hub USSD running on port 3000'));
