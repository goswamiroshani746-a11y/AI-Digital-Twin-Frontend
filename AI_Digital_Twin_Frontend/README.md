# AI-Based Digital Twin System — Frontend Prototype

Responsive multi-page frontend for the project **AI-Based Digital Twin System for Predicting Human Decisions and Outcomes**.

## Run on Windows
1. Extract `AI_Digital_Twin_Frontend.zip`.
2. Open the extracted folder in VS Code.
3. Double-click `index.html`, or use the VS Code Live Server extension and choose **Open with Live Server**.
4. Start from Home, then use the sidebar to navigate.

No `npm install` is needed. This is plain HTML, CSS and JavaScript.

## Pages included
- Home
- Login and Registration (UI demo only)
- User Dashboard
- Digital Twin Profile
- Data Input / CSV selection UI
- AI Prediction UI
- What-if Scenario Simulator
- Analytics and Visualizations
- Prediction History and Reports
- Profile and Settings
- Admin Dashboard
- User Management
- Dataset and Model Management
- Prediction Monitoring

## Important limitations
- This is the frontend only. Flask, MySQL/XAMPP and a trained ML model are not connected.
- Dashboard values and charts are sample placeholders.
- The prediction page uses an illustrative demo formula, not a trained AI model.
- Form data is stored in browser localStorage only where noted. Authentication is not secure or functional.
- Do not use real passwords or sensitive personal information.

## Planned integration
Use Flask routes and templates, connect MySQL tables (`users`, `digital_twin_profiles`, `predictions`, `scenario_history`), then replace demo actions with API calls to a validated model pipeline. Report metrics only after evaluating a labelled dataset on a held-out test set.
