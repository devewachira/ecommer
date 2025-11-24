import { initiateSTKPush } from '../utils/mpesa.js';
import OrderModel from '../models/order.model.js'

export async function stkPushController(request, response) {
    try {
        const { phoneNumber, amount, orderId } = request.body;

        if (!phoneNumber || !amount || !orderId) {
            return response.status(400).json({
                message: 'Phone number, amount, and order ID are required.',
                error: true,
                success: false
            });
        }

        const mpesaResponse = await initiateSTKPush(phoneNumber, amount, orderId);

        return response.json({
            message: 'STK push initiated successfully.',
            data: mpesaResponse,
            error: false,
            success: true
        });

    } catch (error) {
        console.error('Error in STK push controller:', error);
        return response.status(500).json({
            message: error.message || 'Failed to initiate STK push.',
            error: true,
            success: false
        });
    }
}

export async function mpesaCallbackController(request, response) {
    try {
        const callbackData = request.body;
        console.log("M-Pesa Callback Data:", JSON.stringify(callbackData, null, 2));

        const {
            Body: {
                stkCallback: {
                    CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata
                }
            }
        } = callbackData;

        if (ResultCode === 0) {
            // Payment was successful
            const orderId = CallbackMetadata.Item.find(item => item.Name === 'AccountReference').Value;
            const amount = CallbackMetadata.Item.find(item => item.Name === 'Amount').Value;
            const mpesaReceiptNumber = CallbackMetadata.Item.find(item => item.Name === 'MpesaReceiptNumber').Value;
            const transactionDate = CallbackMetadata.Item.find(item => item.Name === 'TransactionDate').Value;
            const phoneNumber = CallbackMetadata.Item.find(item => item.Name === 'PhoneNumber').Value;

            // Update your order in the database (field names match schema)
            await OrderModel.findByIdAndUpdate(orderId, {
                payment_status: 'PAID',
                paymentMethod: 'M-Pesa',
                mpesaReceiptNumber: mpesaReceiptNumber,
                mpesaTransactionDate: transactionDate,
                mpesaPhoneNumber: phoneNumber,
                mpesaAmount: amount,
                // Add any other relevant M-Pesa specific details
            });

            console.log(`Payment successful for order ${orderId} with MpesaReceiptNumber: ${mpesaReceiptNumber}`);
            // You might want to send a success notification to the user or a webhook to another system
        } else {
            // Payment failed or was cancelled
            console.log(`Payment failed for CheckoutRequestID: ${CheckoutRequestID}. Reason: ${ResultDesc}`);
            // You might want to update the order status to 'failed' or 'cancelled'
        }

        return response.json({ message: 'Callback received and processed.' });

    } catch (error) {
        console.error('Error in M-Pesa callback controller:', error);
        return response.status(500).json({
            message: error.message || 'Failed to process M-Pesa callback.',
            error: true,
            success: false
        });
    }
}
