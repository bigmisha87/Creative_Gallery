(() => {
  'use strict';
  // These are teaching examples with unverified publication, not confirmed campaigns.
  const metadata=[
    ['david-variant-teresa',13,'לא מזוהה','פער בין דמות מוכרת להתנהגות שאינה צפויה ממנה מזמין לשאול אם הדימוי אמין.'],
    ['david-variant-authority',13,'לא מזוהה','שינוי הסממנים של דמות מוכרת יוצר סתירה שמעלה שאלות על אמינות דימויים.'],
    ['david-variant-gandhi',13,'לא מזוהה','הצבת דמות המזכירה את גנדי בסיטואציה שאינה צפויה ממנה יוצרת פער לפענוח.'],
    ['david-variant-closets',14,'IKEA','הצעת 1+1 מוצגת באמצעות שני ארונות שונים; הקשר ביניהם נתון לפרשנות.'],
    ['david-variant-sale-training',4,'IKEA','אימון לחימה מחובר לשפת מבצעים באמצעות משחק המילים Ready for sale.'],
    ['david-variant-trucks',10,'IKEA','שורת משאיות ארוכה מקצינה את ההכנות הדרושות לקראת מבצע.'],
    ['david-variant-news',4,'לא מזוהה','דמות של פינוקיו משולבת בעולם שידורי החדשות, ורומזת לשקר דרך האף המוכר.'],
    ['david-variant-guard',6,'Taster’s Choice','בלי הקפה, הערנות נעלמת אפילו במקום שבו שומרים אמורים לעמוד על המשמר.'],
    ['david-variant-mona',6,'Taster’s Choice','בלי הקפה, אפילו דמות מתוך ציור מוכר נרדמת; זו וריאציה נפרדת על אותו רעיון.'],
    ['david-variant-phone',6,'לא מזוהה','היעדר הטלפון מתואר כחזרה קיצונית לכתיבה על קיר מערה.']
  ];
  if (!Array.isArray(window.lessonVariantVisuals) || window.lessonVariantVisuals.length!==metadata.length) throw Error('Missing teaching examples');
  window.lessonVariantCards=window.lessonVariantVisuals.map((item,i)=>{
    const [id,techniqueIndex,brand,mechanism]=metadata[i];
    return {id,techniqueIndex,brand,brandStatus:brand==='לא מזוהה'?'unidentified':'unverified',title:item.title,
      observation:item.description,message:'דוגמת לימוד מתוך המצגת; המסר והשיוך הם פרשנות.',mechanism,
      decode:mechanism,execution:'הדימוי והטקסט נבדקו מתוך המצגת; פרטי יצירה ופרסום לא אומתו.',
      takeaway:'בדקו מה השתנה בדימוי וכיצד השינוי תומך ברעיון.',visibleText:'',
      note:`מקור: ${item.source}. דוגמת לימוד: לא אומת אם פורסמה כמודעה אמיתית, והשיוך לטכניקה הוא פרשנות.`,
      image:item.image,thumbnail:item.image,width:1024,height:1024,sourceUrl:'',externalSources:[],supplemental:true,unverifiedPublication:true};
  });
})();
