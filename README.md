# API Tester Application

A professional, high-performance API testing tool developed with React, TypeScript, and Tailwind CSS. This application is designed to provide a seamless experience for testing HTTP requests, similar to Postman.

## 📋 Features & Checklist Compliance

### 1. User Interface & Experience (UI/UX)
* **Responsive Design**: Fully optimized for various screen sizes.
* **Dark Mode**: Built-in support for a sleek, dark-themed UI.
* **Multi-Tab Support**: Manage multiple API requests concurrently in separate tabs.
* **Loading States**: Visual feedback during network requests.

### 2. HTTP Request Management
* **Method Selection**: Support for GET, POST, PUT, PATCH, and DELETE.
* **URL Handling**: Robust URL input with validation and environment variable support.
* **Dynamic Configurations**: Ability to add, edit, or delete Query Parameters and Headers.
* **JSON Editor**: Dedicated area for raw JSON body input.
* **Response View**: Detailed display of Status Code and server responses.

### 3. Data Persistence & Management
* **History Tracking**: Automatic saving of request history to localStorage.
* **Collections**: Organize requests into logical folders.
* **Clear All**: Reset fields and clear current request data.
* **Import/Export**: Support for backing up and restoring collections via JSON files.

## 🛠 Project Architecture
* **Context API**: Global state management for Tabs, History, and Collections.
* **Persistence Layer**: Data synchronization using localStorage with the `postman_collections` key.
* **Request Engine**: Built on the native fetch API with custom headers and body serialization logic.

## 🚀 How to Run
1. **Clone the repository:**
   `git clone https://github.com/your-username/api-tester.git`
   `cd api-tester`
2. **Install dependencies:**
   `npm install`
3. **Start the development server:**
   `npm run dev`

## 🧪 Testing Guide
To verify all features, use the provided `test_script.js`:
1. Open the application in your browser.
2. Open the Console (F12).
3. Paste the contents of `test_script.js` and press Enter.