HAYAT FLOW — LOCAL DEMO PROTOTYPE
=================================

START
-----
1. Keep every file in this single folder. There is NO assets/ folder.
2. Open this folder in VS Code.
3. Install/enable the Live Server extension if needed.
4. Right-click login.html and choose Open with Live Server.
5. Create an account. Choose Donor or Patient / requester. Donor accounts must save a blood group.
6. Open Admin portal from the sidebar footer link. On first open, create a local admin passphrase of at least 10 characters.
7. Create a sample blood request. Same-group donor accounts saved in this SAME browser profile will receive in-app alerts.

PAGES
-----
index.html            Entry redirect
login.html            Member sign-in
signup.html           Create member account
dashboard.html        Home dashboard + campaign preview video
donors.html           Donor directory + filters
requests.html         Community request board
request-blood.html    Create a request
register-donor.html   Create/update donor profile
locations.html        Approximate Karachi request map (Leaflet/OpenStreetMap needs internet)
notifications.html   In-app alerts + browser alert permission
activity.html         My requests and donor activity
profile.html          Profile settings and sign out
campaign.html         Full campaign video and awareness content
admin.html            Local demo coordinator portal
about.html            Safety/privacy information

ASSETS (ALL IN ROOT; NO SUBFOLDER)
---------------------------------
logo.png, app-icon-192.png, app-icon-512.png, clinic-hero.png, video-poster.jpg, hayatflow-promo.mp4
The video path used in HTML is exactly: hayatflow-promo.mp4

IMPORTANT LIMITATIONS
---------------------
This is a browser-only prototype. Accounts, donor profiles, requests and notifications are stored in localStorage on one browser/device. They do NOT sync between devices or users. Browser notifications are local to this browser and require permission. The admin passphrase is hashed in local browser storage, but the admin page is still client-side and can be bypassed by someone who can modify browser storage/source. Do NOT deploy this as a real service or store real patient information.

For a real multi-user app, connect a secure backend (e.g. Firebase/Supabase or a custom API) with server-side authentication, role-based admin permissions, database rules, audit logs, push notifications (FCM/Web Push), and verified hospital/coordinator workflows. Never put a production admin password, service key or database secret in HTML/JavaScript.

MEDICAL SAFETY
--------------
The app only suggests profiles by the same ABO/Rh label selected in the request; this is NOT a transfusion compatibility decision. Donor eligibility, testing, blood component selection and compatibility crossmatch must be assessed by a licensed blood bank/clinical team. Donating is voluntary. The app does not provide emergency medical care. For urgent situations, contact the treating hospital or local emergency service directly.

SAMPLE DATA
-----------
The donor/request cards marked SAMPLE are fictional demonstration records. They are not real people, hospitals or active requests.
