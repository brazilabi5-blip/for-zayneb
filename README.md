# For Zayneb ❤️

A small romantic Flask website with a luxury black-and-red rose theme.

## Run it on your computer

1. Install Python 3.
2. Open a terminal in this folder.
3. Install Flask:

   ```bash
   pip install -r requirements.txt
   ```

4. Start the website:

   ```bash
   python app.py
   ```

5. Open http://127.0.0.1:5000 in your browser.

The local address only works on your computer. To send Zayneb a link she can open anywhere, deploy this project to a hosting service such as Render.

## Deploy on Render

- Create a new **Web Service** and connect/upload this project to a GitHub repository.
- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`
- Choose the free/available instance option shown in your account.

Once deployed, share the public `onrender.com` URL with her.

You can edit the letter in `templates/index.html`, inside the paragraph with class `message`.
