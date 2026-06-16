# API Tester Application

A professional, high-performance API testing tool developed with **React**, **TypeScript**, and **Tailwind CSS**. This application is designed to act as a lightweight, efficient, and user-friendly alternative to Postman for testing and organizing HTTP requests.

---

## 📋 Features & Functionalities

### 1. User Interface & Experience (UI/UX)
* **Responsive Design**: Built with Tailwind CSS, ensuring a clean and usable interface on different screen sizes.
* **Dark Mode**: Supports a sleek dark-themed UI to reduce eye strain during long development sessions.
* **Multi-Tab Interface**: Allows managing and working on multiple API requests simultaneously in separate tabs.
* **Loading States**: Provides visual feedback during network requests.

### 2. HTTP Request Management
* **Method Selection**: Supports all standard HTTP methods: `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`.
* **URL & Variables**: Robust URL handling with support for environment variables (e.g., using `{{base_url}}`).
* **Dynamic Configurations**: 
    * **Query Parameters**: Easily add, edit, or remove parameters with enable/disable toggles.
    * **Headers**: Manage custom request headers with ease.
    * **JSON Body Editor**: A dedicated area for raw `JSON` input to test POST/PUT/PATCH requests.
* **Response View**: Clearly displays the server's status code, response time, and the response body.

### 3. Data Persistence & Management
* **History Tracking**: Automatically saves all your past requests in `localStorage` for quick access.
* **Collections**: Organize requests into custom folders (Collections) for better project management.
* **Clear All**: A utility function to quickly reset the current tab and clear all fields.
* **Import/Export**: Easily back up your collections to a `JSON` file and restore them whenever needed.

---

## 🛠 Project Architecture
* **State Management**: Uses React Context API (`TabContext`, `HistoryContext`, `CollectionContext`) to ensure seamless data flow.
* **Persistence**: Synchronizes data with browser `localStorage` under the key `postman_collections`.
* **Request Engine**: Powered by the native `fetch` API, enabling direct and performant communication with servers.

---

## 🚀 How to Run the Project

Follow these steps to set up the project on your local machine:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your computer.

### 2. Installation
Open your terminal in the project directory and run the following command to install all necessary dependencies:
```bash
npm install
3. Starting the Server
After the installation is complete, start the development server using:

Bash
npm run dev
Once the server is running, the terminal will show a local address (usually http://localhost:5173). Open this link in your web browser to use the application.

💡 Usage Guide
Managing Tabs: Use the + button in the Tab Bar to create a new request tab.

Environment Variables: Click on the Settings button in the header to define variables like base_url. You can then use them in the URL bar (e.g., {{base_url}}/posts).

Saving Requests: When you have a request ready, click the Save button. It will prompt you to select a collection folder.

Exporting Data: In the Sidebar, under the Collections tab, click Export to save your work as a JSON file. Use Import to load it back later.
