# Poshitha_ChatUI — Chat UI Application

## Overview
Nova Chat is a modern, responsive chat user interface inspired by platforms such as ChatGPT and Claude. The application focuses on delivering a clean, intuitive, and interactive user experience using frontend technologies only.

This project simulates an AI conversation system with dynamic message rendering, typing indicators, and a structured layout including a sidebar, welcome screen, and chat interface.

---

## Features

- User and AI message bubbles with clear visual distinction  
- Welcome screen with interactive suggestion cards  
- Dynamic message rendering using JavaScript  
- Typing indicator with animated dots  
- Smart mock AI responses based on user input  
- Auto-resizing textarea input  
- Send button state management (enabled/disabled)  
- Scroll-to-bottom functionality for new messages  
- Sidebar with chat history and user profile  
- Fully responsive design (mobile, tablet, desktop)  

---

## Technologies Used

- HTML5 (semantic structure)  
- CSS3 (Flexbox, variables, animations, responsive design)  
- JavaScript (DOM manipulation, logic handling)  
- jQuery (event handling and interactivity)  
- Bootstrap 5 (layout and responsiveness)  
- Font Awesome (icons)  
- Google Fonts (Inter typography)  

---

## Project Structure
 
Poshitha_ChatUI/
│
├── index.html
├── css/
│ └── style.css
├── js/
│ └── chat.js
├── screenshots/
│ ├── desktop1.png
│ ├── desktop2.png
│ └── mobile.png
└── README.md


---

## How to Run

1. Download or extract the project folder  
2. Open the folder  
3. Open `index.html` in any modern web browser  

No installation or backend setup is required.

---

## Application Workflow

1. The user selects a suggestion or types a message  
2. The send button activates when input is provided  
3. On sending:
   - The user message appears instantly  
   - The welcome screen is hidden  
   - A typing indicator is displayed  
4. After a short delay, a mock AI response is generated  
5. The AI message appears with animation  
6. The chat automatically scrolls to the latest message  

---

## Responsive Design

The interface adapts seamlessly across devices:

- Mobile devices (≥ 320px)  
- Desktop screens (up to 1920px)  

The sidebar hides on smaller screens, and layout elements adjust for usability.

---

## Design Approach

- Clean and modern UI inspired by ChatGPT  
- Consistent spacing and alignment  
- Subtle animations for smooth interaction  
- Clear differentiation between user and AI messages  
- Professional typography using Google Fonts  

---

## Testing Checklist

- Messages display correctly for both user and AI  
- Send button enables/disables appropriately  
- Enter key sends message; Shift + Enter creates a new line  
- Typing indicator shows and hides correctly  
- Textarea resizes dynamically  
- Suggestion cards populate input correctly  
- Auto-scroll works for new messages  
- Layout is responsive across devices  
- No errors in browser console  

---

## Future Enhancements

- Dark mode toggle  
- Chat export functionality  
- Real AI API integration  
- Message formatting (code blocks, markdown support)  
- Persistent chat history  

---

## Author

Poshitha A Kundar

---

## Note

This project was developed as part of a Chat UI development assignment. It focuses on frontend design and interaction without backend integration.
