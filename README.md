# Sign Up Page

A simple, modern sign-up form built with HTML, CSS, and vanilla JavaScript. It features client-side validation for email, password strength, and password confirmation. Upon successful validation, it displays a success message and resets the form.

## Features

- **Email Validation**: Ensures the entered email matches a standard format (e.g., `user@example.com`).
- **Password Requirements**: Must be at least 8 characters long, include at least one uppercase letter, one lowercase letter, and one number.
- **Password Confirmation**: Checks that the re-entered password matches the original.
- **User-Friendly Feedback**: Alerts for validation errors; success alert on form submission.
- **Responsive Design**: Centered layout with a dark theme, hover effects, and focus states for better UX.
- **No Backend**: Pure frontend implementation—form data is not submitted anywhere.

## Technologies Used

- **HTML5**: Structure and form elements.
- **CSS3**: Styling with Flexbox for layout, custom properties, and transitions for interactivity.
- **Vanilla JavaScript**: Form handling, regex-based validation, and event listeners.

## Quick Start

1. **Download the Files**:
   - Save `index.html`, `style.css`, and `script.js` in the same folder.

2. **Run Locally**:
   - Open `index.html` in any modern web browser (e.g., Chrome, Firefox).
   - No server required—works offline.

3. **Test the Form**:
   - Fill in the fields and submit.
   - Try invalid inputs to see validation alerts (e.g., weak password or mismatched confirmation).

## File Structure

```
.
├── index.html      # Main page with form markup
├── style.css       # Styles for layout, colors, and interactions
└── script.js       # JavaScript for form validation and submission handling
```

## Screenshots

### Desktop View
![Sign Up Form](https://via.placeholder.com/800x600?text=Sign+Up+Form+Preview)  
*(Centered dark-themed box with inputs and buttons. Note: Replace with actual screenshot for production.)*

### Form Validation in Action
- Invalid email: "Please enter a valid email"
- Weak password: "Password must have 8 chars, uppercase, lowercase & number"
- Mismatched passwords: "Passwords do not match"
- Success: "Account Created Successfully 🎉" (form resets)

## Potential Improvements

- Add username validation (e.g., length or uniqueness check).
- Integrate with a backend API for actual user registration.
- Enhance accessibility (e.g., ARIA labels, better error display instead of alerts).
- Add loading states or animations for submission.

## License

This project is open-source and free to use/modify under the MIT License. Feel free to fork or contribute!

---

*Built with ❤️ for a quick frontend demo. Last updated: January 02, 2026.*
