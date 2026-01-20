Kronos pro is a fun and "cool-looking" website that tells you more than just how old you are. It treats your life like a mission dashboard.

What does it do?
Exact Age: Tells you exactly how many years, months, and days old you are.
Life Progress: Shows a glowing circle that fills up as you get closer to your next birthday.
Fun Stats: Tells you how many weeks you've lived and how many times your heart has beaten (estimated).

How It Works (The Tech)
1. The "Skeleton" (HTML): I used SVG (Scalable Vector Graphics) for the circular chart. This ensures the graphics stay sharp on any screen size, from a phone to a 4K monitor.
2. The "Style" (CSS): I used CSS Variables. This allows the entire theme (colors, glows, fonts) to be changed by editing just one line of code. It makes the app "Theme-Ready."
3. The "Brain" (JavaScript): The app uses a Borrowing Algorithm.

The Problem: Months have different days (28, 30, or 31).
The Solution: If the current day is less than your birth day, the code "looks back" at the previous month, finds exactly how many days it had, and adds them to the calculation. This makes it 100% accurate.

How to Use
1. Enter your Date of Birth in the input field.
2. Click ANALYZE BIOMETRICS.
3. Explore your age metrics, year progress, and estimated heartbeats!
