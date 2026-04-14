# CurrencyFlow - Smart Currency Converter

A modern, responsive web application for real-time currency conversion with a sleek dark/light mode interface.

## 🌟 Features

### Core Functionality
- **Real-Time Conversion**: Instant currency conversion using live exchange rates from a reliable API
- **150+ Currencies**: Support for over 150 global currencies
- **Smart Input Validation**: Automatic validation for amounts with minimum value enforcement
- **Currency Flags**: Visual country flags for each currency selection
- **Swap Functionality**: One-click currency swapping between "from" and "to" fields

### User Experience
- **Dark/Light Mode**: Toggle between themes with automatic persistence
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Loading States**: Visual feedback during API calls and conversions
- **Error Handling**: Graceful error messages for network issues or invalid inputs
- **Real-Time Updates**: Automatic conversion updates as you type or change currencies

### Additional Features
- **Exchange Rate Display**: Shows current exchange rate and last update time
- **Feature Highlights**: Dedicated section showcasing app benefits
- **Accessibility**: Proper ARIA labels and semantic HTML structure
- **Performance Optimized**: Efficient API usage with loading indicators

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom properties (variables), Flexbox, Grid, and responsive design
- **JavaScript (ES6+)**: DOM manipulation, async/await for API calls, localStorage for theme persistence
- **Font Awesome**: Icon library for visual elements
- **Open Exchange Rates API**: Free API for live currency data

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection for real-time exchange rates

### Installation
1. Clone or download this repository
2. Navigate to the project folder
3. Open `index.html` in your web browser

No additional setup or dependencies required!

## 📖 Usage

1. **Enter Amount**: Type the amount you want to convert in the input field
2. **Select Currencies**: Choose your source and target currencies from the dropdowns
3. **View Results**: The converted amount appears instantly below
4. **Swap Currencies**: Use the swap button to reverse the conversion direction
5. **Toggle Theme**: Click the moon/sun icon to switch between light and dark modes

## 📁 Project Structure

```
JS_MiniProject/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with theme variables
├── app.js             # Main application logic
├── codes.js           # Currency code mappings
└── README.md          # Project documentation
```

## 🔧 API Information

- **API Provider**: Open Exchange Rates (open.er-api.com)
- **Endpoint**: `https://open.er-api.com/v6/latest/{base_currency}`
- **Rate Limiting**: Free tier with reasonable limits
- **Data Freshness**: Rates updated regularly

## 🎨 Customization

### Adding New Currencies
Edit `codes.js` to add new currency mappings:
```javascript
const countryList = {
  // Add new entries
  "NEW": "CC",  // Currency Code: Country Code
};
```

### Styling Modifications
- Colors and themes are defined as CSS variables in `:root`
- Responsive breakpoints are set for different screen sizes
- Font Awesome icons can be customized via their classes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Currency data provided by [Open Exchange Rates](https://open.er-api.com)
- Icons by [Font Awesome](https://fontawesome.com)
- Flag images from [FlagsAPI](https://flagsapi.com)

---

Built with ❤️ for global currency conversion needs.</content>
<parameter name="filePath">c:\JS_MiniProject\README.md