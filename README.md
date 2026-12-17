# גלריית קריאייטיב — האוסף של מישה

גרסת צפייה בלבד של הגלריה: מודעות ממוינות לפי טכניקות קריאייטיב.

**לצפייה באתר:**

https://creative-gallery-2jk.pages.dev

בגרסה הזו אין מחולל קריאייטיב, אין שאלון בריף ואין כלי ניהול.
זה אתר סטטי: אין בו שרת ואין בו מפתחות.

## הפעלה מקומית

```powershell
py -m http.server 4173 --bind 127.0.0.1
```

ואז לפתוח בדפדפן:

http://127.0.0.1:4173/index.html

## מבנה

- `index.html` — דף הגלריה
- `catalog.json`, `brand-export-review.json`, `review-candidates.json` — נתוני הדוגמאות
- `published-content.json` — סדר הקטגוריות שנשמר באתר המקורי
- `media/` — התמונות
