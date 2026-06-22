@echo off
echo ==========================================
echo    PTU Portal QA Automation Framework
echo ==========================================
echo.
echo Step 1: Saving session...
echo Please login manually in the browser
echo Press ENTER after dashboard loads
echo.
node save-session.js
echo.
echo Step 2: Running all tests...
npx playwright test 2_dashboard.spec.js 3_studentprofile.spec.js 4_oldquestionpaper.spec.js 5_banktransactions.spec.js 6_logout.spec.js --headed --project=chromium
echo.
echo Step 3: Opening test report...
npx playwright show-report