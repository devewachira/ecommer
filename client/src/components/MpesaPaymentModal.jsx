import React, { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { useNavigate } from 'react-router-dom';

const MpesaPaymentModal = ({ close, cartItemsList, addressList, selectAddress, totalPrice }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePhoneNumberChange = (e) => {
        // Basic validation: M-Pesa phone numbers usually start with 07 or 2547
        const input = e.target.value;
        // Allow only digits and limit to common phone number lengths
        if (/^\d*$/.test(input) && input.length <= 12) { 
            setPhoneNumber(input);
        }
    };

    const handleInitiatePayment = async (e) => {
        e.preventDefault();

        // Further validation for M-Pesa number format
        // Example: starts with 2547 or 07 and has 9 or 10 digits after that
        const validPhoneNumberRegex = /^(07|2547)\d{8}$/;
        if (!validPhoneNumberRegex.test(phoneNumber)) {
            toast.error('Please enter a valid M-Pesa phone number (e.g., 0712345678 or 254712345678).');
            return;
        }

        const normalizedPhoneNumber = phoneNumber.startsWith('07') ? `254${phoneNumber.substring(1)}` : phoneNumber;
        
        if (!addressList[selectAddress]?._id) {
            toast.error('Please select a delivery address.');
            return;
        }
        if (totalPrice <= 0) {
            toast.error('The total amount must be greater than zero.');
            return;
        }

        try {
            setLoading(true);

            // 1. Create a pending order
            toast.loading("Creating pending order...");
            const orderResponse = await Axios({
                ...SummaryApi.CashOnDeliveryOrder, // Reusing this endpoint, but actual payment status will be updated by M-Pesa callback
                data: {
                    list_items: cartItemsList,
                    addressId: addressList[selectAddress]?._id,
                    subTotalAmt: totalPrice,
                    totalAmt: totalPrice,
                    paymentMethod: 'M-Pesa (Pending)',
                    paymentStatus: 'pending',
                }
            });

            if (!orderResponse.data.success) {
                toast.error(orderResponse.data.message || 'Failed to create pending order.');
                setLoading(false);
                return;
            }
            toast.dismiss(); // Dismiss the "Creating pending order..." toast
            toast.success("Pending order created.");
            const orderId = orderResponse.data.data._id; // Get the ID of the newly created pending order

            // 2. Initiate M-Pesa STK Push
            toast.loading("Initiating M-Pesa STK Push...");
            const mpesaResponse = await Axios.post('/api/mpesa/stk-push', {
                phoneNumber: normalizedPhoneNumber,
                amount: totalPrice,
                orderId: orderId,
            });
            toast.dismiss(); // Dismiss the "Initiating M-Pesa STK Push..." toast

            if (mpesaResponse.data.success) {
                toast.success('M-Pesa STK Push initiated. Please check your phone for the prompt.');
                close();
                navigate('/success', {
                    state: {
                        text: "Order"
                    }
                }); // Redirect to success page, M-Pesa callback will update actual payment status
            } else {
                toast.error(mpesaResponse.data.message || 'Failed to initiate M-Pesa payment.');
            }
        } catch (error) {
            AxiosToastError(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className='fixed top-0 bottom-0 left-0 right-0 p-4 bg-neutral-800 bg-opacity-60 flex items-center justify-center z-50'>
            <div className='bg-white max-w-sm w-full p-4 rounded'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-semibold'>Pay with M-Pesa</h1>
                    <button onClick={close} className='w-fit block ml-auto'>
                        <IoClose size={25} />
                    </button>
                </div>
                <form className='my-3 grid gap-4' onSubmit={handleInitiatePayment}>
                    <div className='grid gap-1'>
                        <label htmlFor='mpesaPhoneNumber'>M-Pesa Phone Number:</label>
                        <input
                            type='tel'
                            id='mpesaPhoneNumber'
                            className='bg-blue-50 p-2 border rounded outline-none focus:border-primary-200'
                            name='phoneNumber'
                            value={phoneNumber}
                            onChange={handlePhoneNumberChange}
                            placeholder='e.g., 254712345678 or 0712345678'
                            required
                        />
                    </div>
                    <button
                        type='submit'
                        className='bg-green-600 hover:bg-green-700 text-white py-2 rounded font-semibold'
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : 'Pay Now'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default MpesaPaymentModal;
