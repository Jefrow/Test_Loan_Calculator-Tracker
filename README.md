# Loan Calculator & Tracker

A modern, interactive loan calculator and payment tracker built with React and Vite. This application helps users calculate monthly loan payments, track payment history, and visualize their loan payoff progress in real-time.

## Features

### Core Functionality
- **Loan Calculation**: Calculate monthly payments based on principal amount and annual interest rate
- **Payment Tracking**: Record and track individual payments over time with detailed breakdowns
- **Real-time Balance Updates**: See your remaining balance update instantly with each payment
- **Payment History**: Comprehensive table view of all payments with principal and interest breakdown
- **Input Validation**: Smart validation to prevent invalid payment amounts and edge cases

### Data & Persistence
- **LocalStorage Persistence**: All loan data and payment history automatically saved to browser storage
- **Session Recovery**: Resume your loan tracking even after closing the browser

### Visualizations
- **Amortization Schedule**: Complete payoff timeline showing total interest, payoff date, and payment count
- **Loan Progress Bar**: Visual progress indicator showing percentage paid off
- **Principal vs Interest Chart**: Pie chart breakdown of your loan composition
- **Balance Over Time Chart**: Line chart tracking balance reduction across payments
- **Payment History Chart**: Stacked bar chart showing principal and interest per payment

### User Experience
- **Dark/Light Theme Toggle**: Switch between dark and light modes with persistent preference
- **Currency Formatting**: All amounts displayed with proper formatting ($1,000,000.00)
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Polished transitions and theme-switching animations
- **Warning System**: Helpful alerts for edge cases and invalid inputs

## How It Works

The calculator uses a simple interest calculation model:
- Monthly interest is calculated as: `(Annual Interest Rate / 12) × Current Balance`
- Minimum payment is: `1% of Balance + Monthly Interest`
- Each payment reduces the principal by: `Payment Amount - Monthly Interest`

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd loan-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## Usage

### Starting a New Loan

1. Enter the **Principal Amount** (the initial loan amount)
2. Enter the **Annual Interest Rate** (as a percentage)
3. Click **Calculate** to initialize your loan

### Making Payments

1. Once a loan is active, enter your payment amount
2. The calculator will validate that your payment meets the minimum requirement
3. Click **Make Payment** to record the payment
4. View your updated balance and payment history

### Resetting

Click the **Reset Loan** button to clear all data and start over with a new loan.

## Project Structure

```
loan-calculator/
├── src/
│   ├── components/
│   │   ├── StartingInputs.jsx          # Initial loan input form
│   │   ├── Payments.jsx                # Payment input component
│   │   ├── PaymentItem.jsx             # Individual payment row
│   │   ├── LoanBreakdown.jsx           # Loan summary display
│   │   ├── History.jsx                 # Payment history table
│   │   ├── AmortizationSchedule.jsx    # Payoff schedule with timeline
│   │   ├── LoanProgress.jsx            # Progress bar visualization
│   │   ├── ThemeToggle.jsx             # Dark/light mode toggle
│   │   ├── PrincipalInterestChart.jsx  # Pie chart for loan composition
│   │   ├── BalanceOverTimeChart.jsx    # Line chart for balance tracking
│   │   └── PaymentHistoryChart.jsx     # Bar chart for payment breakdown
│   ├── hooks/
│   │   └── useLocalStorage.js          # Custom hook for localStorage persistence
│   ├── styles/
│   │   ├── App.css                     # Main app styles
│   │   ├── Calculator.css              # Calculator component styles
│   │   ├── Themes.css                  # Theme variables (light/dark)
│   │   ├── index.css                   # Global styles
│   │   └── components/                 # Component-specific styles
│   │       ├── Buttons.css
│   │       ├── Inputs.css
│   │       ├── LoanBreakdown.css
│   │       ├── History.css
│   │       ├── Charts.css
│   │       ├── AmortizationSchedule.css
│   │       └── ThemeToggle.css
│   ├── utils/
│   │   ├── calculations.js             # Financial calculation functions
│   │   ├── validations.js              # Input validation logic
│   │   ├── handlers.js                 # Event handlers
│   │   └── formatters.js               # Number/currency formatting utilities
│   ├── App.jsx                         # Main app component
│   ├── Calculator.jsx                  # Main calculator with state management
│   └── main.jsx                        # App entry point
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Technologies Used

- **React 19.1.0** - Modern UI library with hooks
- **Vite 7.0.0** - Lightning-fast build tool and dev server
- **Recharts 2.15.0** - Composable charting library
- **ESLint** - Code linting and quality checks
- **CSS3** - Modern styling with CSS custom properties, Grid, and Flexbox
- **LocalStorage API** - Browser-based data persistence

## Key Components & Utilities

### Calculator (`src/Calculator.jsx`)
Main component managing application state:
- Form inputs (principal, interest, payment amounts)
- Loan data (balance, minimum payment, total paid) with localStorage persistence
- Payment history with localStorage persistence
- Warning messages and validation states

### Financial Calculations (`src/utils/calculations.js`)
18 calculation functions including:
- `calcInterest()` - Monthly interest amount
- `calcBalance()` - Balance after interest
- `calcMinPay()` - Minimum required payment
- `calcPrincipalPaid()` - Principal portion of payment
- `calcNewBalance()` - Remaining balance after payment
- `calcMonthsUntilPayoff()` - Time to full payoff
- `calcPayoffDate()` - Estimated payoff date
- `calcTotalInterest()` - Total interest over loan lifetime

### Formatting Utilities (`src/utils/formatters.js`)
Number and currency formatting:
- `formatCurrency()` - Format with $ and commas (e.g., $1,000,000.00)
- `formatNumber()` - Format numbers with commas
- `formatPercentage()` - Format percentages
- `parseCurrency()` - Parse formatted strings back to numbers

### Custom Hooks (`src/hooks/useLocalStorage.js`)
React hooks for data persistence:
- `useLocalStorage()` - Persist state to browser localStorage
- Automatic serialization/deserialization
- Error handling and fallbacks

### Validation (`src/utils/validations.js`)
Comprehensive input validation:
- Empty input checks
- Payment amount validation
- Final payment edge case detection
- Existing debt warnings
- Numeric input verification

## Recent Improvements

### Version 2.0 Features ✨
- ✅ **Dark/Light Theme Toggle** - Smooth theme switching with localStorage persistence
- ✅ **LocalStorage Persistence** - All data automatically saved and recovered
- ✅ **Amortization Schedule** - Complete payoff timeline with total interest calculations
- ✅ **Currency Formatting** - Professional formatting with commas and proper decimals
- ✅ **Bug Fixes** - Fixed payment history balance tracking
- ✅ **Enhanced Charts** - Four different visualizations for comprehensive insights
- ✅ **Theme-Aware Styling** - All components support both light and dark modes

## Future Enhancements

- Export payment history to CSV/PDF
- Multiple loan comparison tool
- Early payoff scenario calculator
- Custom payment schedule planner
- Email/SMS payment reminders
- Advanced reporting and analytics
- Print-friendly layouts

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
