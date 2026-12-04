# McDonald's Online Food Ordering – Mini Project

A responsive front-end food ordering website built using **HTML, CSS and JavaScript**. This is a student/educational demo and is not an official McDonald's website.

## Features
- Browse food items in Burgers, Sides, Drinks and Desserts categories
- Add products to the cart
- Increase or decrease item quantities
- Automatic subtotal, 5% demo tax and total calculation
- Demo checkout confirmation
- Responsive layout for desktop and mobile screens

## Project structure
```text
mcdonalds-ordering-mini-project/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run on your computer
1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser. You can also use the VS Code **Live Server** extension.

No installation or database is required.

## Publish the website using GitHub Pages
1. Sign in to [GitHub](https://github.com/).
2. Click **New repository**. Name it `mcdonalds-ordering-mini-project`.
3. Keep it **Public**, then create the repository.
4. In your project folder, open a terminal and run these commands (replace `YOUR-USERNAME` with your GitHub username):

```bash
git init
git add .
git commit -m "Initial McDonald's ordering mini project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mcdonalds-ordering-mini-project.git
git push -u origin main
```

5. Open the repository on GitHub.
6. Go to **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main** and folder **/(root)**, then click **Save**.
9. Wait a minute or two and refresh the Pages section. GitHub will show your live website URL.

Your URL will usually look like:
`https://YOUR-USERNAME.github.io/mcdonalds-ordering-mini-project/`

## Important notes
- The checkout is a front-end demonstration only. It does not send orders to a restaurant, store customer details, process payments or use a database.
- Menu names and prices are sample values for this academic project. Update them in `script.js` if required.
- This is an independent educational project and is not affiliated with or endorsed by McDonald's.
