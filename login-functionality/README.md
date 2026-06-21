# Login Functionality with Session Expiry

Ek complete React login system jo localStorage use karta hai 5-minute session expiry ke saath.

## Features ✨

1. **Login Form** - User ko name, email aur password enter karne ke liye
2. **Welcome Page** - Login ke baad user ko welcome page dikhta hai
3. **Session Timer** - 5 minutes ka countdown timer jo real-time update hota hai (mm:ss format mein)
4. **localStorage Integration** - User credentials automatically store hote hain
5. **Auto Session Expiry** - 5 minutes ke baad automatically logout ho jata hai
6. **Manual Logout** - Logout button se manually logout kar sakte ho
7. **Session Persistence** - Page refresh ke baad bhi session active rahta hai agar time baaki hai
8. **Responsive Design** - Mobile-friendly beautiful UI

## Kaise Kaam Karta Hai? 🔧

### Login Flow:
1. User form fill karta hai (name, email, password)
2. Submit button pe click karta hai
3. Data localStorage mein save hota hai + login time record hota hai
4. Welcome page show hota hai

### Session Management:
- **5-Minute Timer**: Countdown start hota hai, har second update hota hai
- **Auto Logout**: Timer zero ho jaaye to automatically logout ho jata hai
- **Page Refresh**: Agar refresh kaaro to session check hota hai:
  - Agar 5 minutes se pehle refresh karao → logged in state maintain rahe
  - Agar 5 minutes expire ho chuke ho → login page show ho

### localStorage Keys:
- `userData` - User ki information store karta hai (name, email, password)
- `loginTime` - Login ka time timestamp mein store karta hai

## Installation & Running

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

## Code Structure

```
App.jsx
├── getInitialLoginState() - localStorage se state check karta hai
├── useState - Form data, login status, timer manage karta hai
├── useEffect - Timer countdown handle karta hai
├── handleSubmit() - Login form submit karta hai
├── handleLogout() - Logout function
└── formatTime() - Timer ko mm:ss format mein convert karta hai
```

## UI Components

### Login Form
- Beautiful gradient background (purple to violet)
- Input fields with smooth focus effects
- Form validation

### Welcome Page
- User ki information display karega
- Live countdown timer
- Logout button
- Smooth animation on entry

## Try Karo! 🚀

1. Browser mein open karo
2. Name, Email, Password daal kar login karo
3. Welcome page dikhe aur countdown dekhna
4. 5 minutes countdown dekhna
5. Timer zero ho jaaye to automatically login page aa jaaye
6. Ya manually logout button se logout kar sakte ho
