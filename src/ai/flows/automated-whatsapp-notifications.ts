'use server';

/**
 * @fileOverview This file defines a Genkit flow for sending automated WhatsApp notifications
 * to both the barber and the client upon successful payment confirmation for an appointment.
 *
 * - sendWhatsAppNotifications - A function that sends WhatsApp notifications to barber and client.
 * - SendWhatsAppNotificationsInput - The input type for the sendWhatsAppNotifications function.
 * - SendWhatsAppNotificationsOutput - The return type for the sendWhatsAppNotifications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendWhatsAppNotificationsInputSchema = z.object({
  barberPhoneNumber: z
    .string()
    .describe('The barber phone number to send the whatsapp message.'),
  clientPhoneNumber: z
    .string()
    .describe('The client phone number to send the whatsapp message.'),
  clientName: z.string().describe('The name of the client.'),
  appointmentDate: z.string().describe('The date of the appointment.'),
  appointmentTime: z.string().describe('The time of the appointment.'),
  service: z.string().describe('The service chosen for the appointment.'),
  combo: z.string().nullable().describe('The combo added to the appointment, if any.'),
  paymentAmount: z.number().describe('The amount paid for the appointment.'),
  paymentMethod: z.string().describe('The payment method used (Pix/Card).'),
  barberShopAddress: z.string().describe('The address of the barbershop.'),
  paymentConfirmation: z.boolean().describe('Whether the payment is confirmed or not'),
});
export type SendWhatsAppNotificationsInput = z.infer<typeof SendWhatsAppNotificationsInputSchema>;

const SendWhatsAppNotificationsOutputSchema = z.object({
  barberMessageStatus: z.string().describe('The status of the WhatsApp message sent to the barber.'),
  clientMessageStatus: z.string().describe('The status of the WhatsApp message sent to the client.'),
});
export type SendWhatsAppNotificationsOutput = z.infer<typeof SendWhatsAppNotificationsOutputSchema>;

export async function sendWhatsAppNotifications(
  input: SendWhatsAppNotificationsInput
): Promise<SendWhatsAppNotificationsOutput> {
  return sendWhatsAppNotificationsFlow(input);
}

const sendWhatsAppNotificationsFlow = ai.defineFlow(
  {
    name: 'sendWhatsAppNotificationsFlow',
    inputSchema: SendWhatsAppNotificationsInputSchema,
    outputSchema: SendWhatsAppNotificationsOutputSchema,
  },
  async input => {
    // Simulate sending WhatsApp messages or log the messages
    const barberMessage = `New Appointment:\nDate/Time: ${input.appointmentDate} ${input.appointmentTime}\nClient ID: (To be implemented)\nClient Name: ${input.clientName}\nService: ${input.service}\nCombo: ${input.combo ? input.combo : 'None'}\nAmount Paid: ${input.paymentAmount}\nMethod: ${input.paymentMethod}\nPayment Confirmation: ${input.paymentConfirmation}`;

    const clientMessage = `Appointment Confirmed:\nDate/Time: ${input.appointmentDate} ${input.appointmentTime}\nBarbershop Address: ${input.barberShopAddress}\nService: ${input.service}\nAmount Paid: ${input.paymentAmount}\nPolicy: (To be implemented)\nPayment Confirmation: ${input.paymentConfirmation}`;

    // In a real implementation, you would use a WhatsApp API to send these messages
    // For simulation, we'll just log the messages
    console.log('Simulated WhatsApp to Barber:', barberMessage);
    console.log('Simulated WhatsApp to Client:', clientMessage);

    // Return a status indicating that the messages were "sent" (or logged)
    return {
      barberMessageStatus: 'Simulated: Message Logged',
      clientMessageStatus: 'Simulated: Message Logged',
    };
  }
);
