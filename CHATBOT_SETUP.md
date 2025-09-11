# Ekotex Chatbot Widget Setup Guide

## Overview
This chatbot widget provides a WhatsApp-style floating chat interface that collects lead information and sends it via Twilio WhatsApp API.

## Features
- ✅ Floating circular button (bottom-right corner)
- ✅ WhatsApp-style chat UI with bot/user message bubbles
- ✅ Multi-step conversation flow based on property type
- ✅ Data collection for Residential, Commercial, Agriculture, and Industrial properties
- ✅ Twilio WhatsApp integration for lead delivery
- ✅ Responsive design with Tailwind CSS
- ✅ Auto-scroll and loading states
- ✅ Chat reset functionality

## Setup Instructions

### 1. Environment Variables
Create a `.env.local` file in your project root with the following variables:

```env
# Twilio WhatsApp API Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
WHATSAPP_TO=whatsapp:+91XXXXXXXXXX
```

### 2. Twilio Setup
1. Sign up for a Twilio account at https://www.twilio.com
2. Get your Account SID and Auth Token from the Twilio Console
3. Enable WhatsApp Sandbox or get a production WhatsApp number
4. Update the environment variables with your credentials

### 3. Files Created/Modified
- `components/ChatbotWidget.jsx` - Main chatbot component
- `app/api/send-whatsapp/route.js` - WhatsApp API endpoint
- `app/layout.jsx` - Updated to include chatbot widget

### 4. Conversation Flow
The chatbot follows this exact flow:

1. **Initial Question**: "Hello! I'm Ekotex, Are you looking Water Softener? (Yes/No)"
2. **Water Problem**: "Are You Afraid About Water Problem? (Yes/No)"
3. **Basic Info**: Name, Mobile, Location
4. **Property Type**: Residential/Commercial/Agriculture/Industrial
5. **Property-Specific Questions**:
   - **Residential/Commercial**: Pipe Size, Tank Capacity, TDS, PPM
   - **Agriculture**: Pipe Size, Tank Capacity, TDS, Hardness
   - **Industrial**: Company Details, Pipe Size, Remarks, TDS, Hardness
6. **Completion**: "Thank you for the information. Your nearest branch will contact you in 24-48 hrs."

### 5. WhatsApp Message Format
The collected data is sent as a formatted WhatsApp message:

```
📩 New Lead from Website:

Name: {name}
Phone: {mobile}
Location: {location}
Property: {propertyType}
Pipe Size: {pipeSize}
Tank Capacity: {tankCapacity}
TDS: {tds}
PPM/Hardness: {ppmOrHardness}
Remarks: {remarks}

Timestamp: {timestamp}
```

## Usage
1. The chatbot appears as a floating green button in the bottom-right corner
2. Click to open/close the chat window
3. Follow the conversation flow to collect lead information
4. Data is automatically sent to WhatsApp upon completion
5. Chat resets after 3 seconds for the next user

## Customization
- Modify conversation flow in `ChatbotWidget.jsx`
- Update message formatting in `app/api/send-whatsapp/route.js`
- Customize styling with Tailwind classes
- Add validation rules as needed

## Testing
1. Start your development server: `npm run dev`
2. Open the website and look for the green chat button
3. Test the conversation flow
4. Check your WhatsApp for the formatted lead message

## Production Deployment
1. Set environment variables in your hosting platform
2. Ensure Twilio credentials are properly configured
3. Test the complete flow before going live
4. Monitor WhatsApp delivery and error logs

## Troubleshooting
- Check browser console for errors
- Verify Twilio credentials are correct
- Ensure WhatsApp number format includes country code
- Check network connectivity for API calls
