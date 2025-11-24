import axios from 'axios'

const consumerKey = process.env.MPESA_CONSUMER_KEY;
const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
const passKey = process.env.MPESA_PASSKEY;
const shortCode = process.env.MPESA_BUSINESS_SHORTCODE;
const callbackUrl = process.env.MPESA_CALLBACK_URL;

const generateAccessToken = async () => {
    try {
        const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
        const response = await axios.get('https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials', {
            headers: {
                'Authorization': `Basic ${auth}`
            }
        });
        return response.data.access_token;
    } catch (error) {
        console.error('Error generating M-Pesa access token:', error.response ? error.response.data : error.message);
        throw new Error('Failed to generate M-Pesa access token.');
    }
};

const initiateSTKPush = async (phoneNumber, amount, transactionId) => {
    try {
        const normalizedPhoneNumber = phoneNumber.startsWith('07') ? `254${phoneNumber.substring(1)}` : phoneNumber;

        console.log("M-Pesa Config:", {
            consumerKey,
            consumerSecret,
            passKey,
            shortCode,
            callbackUrl
        });

        const accessToken = await generateAccessToken();
        const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, -3);
        const password = Buffer.from(`${shortCode}${passKey}${timestamp}`).toString('base64');

        console.log("STK Push Request Payload:", {
            BusinessShortCode: shortCode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: 'CustomerPayBillOnline',
            Amount: amount,
            PartyA: normalizedPhoneNumber,
            PartyB: shortCode,
            PhoneNumber: normalizedPhoneNumber,
            CallBackURL: callbackUrl,
            AccountReference: transactionId,
            TransactionDesc: `Payment for order ${transactionId}`
        });

        const response = await axios.post('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
            BusinessShortCode: shortCode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: 'CustomerPayBillOnline', // Or CustomerBuyGoodsOnline
            Amount: amount,
            PartyA: normalizedPhoneNumber,
            PartyB: shortCode,
            PhoneNumber: normalizedPhoneNumber,
            CallBackURL: callbackUrl,
            AccountReference: transactionId,
            TransactionDesc: `Payment for order ${transactionId}`
        }, {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error initiating M-Pesa STK push:', error.response ? error.response.data : error.message);
        throw new Error('Failed to initiate M-Pesa STK push.');
    }
};

export {
    generateAccessToken,
    initiateSTKPush
};
