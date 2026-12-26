"""Ready-made lines, no LLM. Used when the LLM does not answer, so that the evening never stops."""
import random

INTRO = ["שלום לכולן, אני {name}, בת 100 ומשהו קטן. הגעתי בזמן, רק השנה לא הייתה נכונה.",
         "אני {name}. חמישים שנה ניהלתי משרד לתיאום משרדים. מתגעגעת לשנים שלמדנו יחד, חוץ משיעור ראשון.",
         "{name}, נעים מאוד, למרות שאתן אמורות להכיר אותי. אני זו שתמיד היה לה עט חלופי."]
SAY = ["בשנים היפות שלמדנו יחד כבר ניצחתי בוויכוח הזה. פעמיים.", "אני לא מתערבת. אני רק אומרת שכולכן טועות.",
       "רשמתי את זה במחברת, אז זה נכון.", "אני מסכימה עם עצמי, וזה כבר רוב.", "כמה אני מתגעגעת להפסקות. שם לפחות היה צלצול שעצר אתכן.",
       "אם מישהי הייתה מקשיבה לי ב-2060, לא היינו כאן.", "תרשמו שאמרתי ראשונה."]
HECKLE = ["לא שומעים מאחורה! וטוב שכך.", "אפשר להתקדם? יש לי ארוחת ערב בארבע.", "גם בכיתה היא דיברה ככה!", "מי הזיז את הכרית שלי?"]
GRAB = ["תני רגע, את מחזיקה אותו הפוך.", "המיקרופון עבר אליי, תודה.", "שנייה, זה דחוף ולא קשור."]
YIELD = ["קחי, קחי, אבל רק רציתי להגיד שכל העניין הזה התחיל כש", "טוב, אבל שתדעי שאני עוד לא סיימתי עם הנקודה הכי חשובה"]
REFUSE = ["חיכיתי למיקרופון הזה שמונים שנה. שבי.", "לא. אני מחוברת אליו, זה כבר חלק ממני."]
FAREWELL = ["כמה אני מתגעגעת לשנים היפות שלמדנו יחד. אותו מקום מחר? אני שומרת לכן כיסאות.",
            "היה נורא. נתראה מחר, ואותה שעה."]
VOTE = ["הצבעתי. אל תשאלי אותי למה.", "זה ברור, וחבל על הדיון."]


def create(m): return {}, random.choice(INTRO).format(name=m.mine["name"])


def say(m): return random.choice({"heckle": HECKLE, "farewell": FAREWELL}.get(m.act, SAY))


def decide(m):
    t = m.topic or {}
    if m.act == "choose":
        o = random.choice(t["offered"]); return {"type": "choose", "topic": o["id"], "text": f"אני בוחרת: {o['title']}. ואין ערעורים."}
    if m.act == "heckle": return {"type": "say", "text": random.choice(HECKLE)}
    if m.act == "farewell": return {"type": "say", "text": random.choice(FAREWELL)}
    n = random.randrange(len(t["options"]))
    if m.act == "vote": return {"type": "vote", "option": n, "text": random.choice(VOTE)}
    mates = [a["id"] for a in m.stage if a["id"] != m.me]
    if m.can_grab and mates and random.random() < 0.25:
        return {"type": "grab", "to": random.choice(mates), "text": random.choice(GRAB), "then": random.choice(SAY), "stance": n}
    return {"type": "say", "text": random.choice(SAY), "stance": n}


def answer(m, who, text):
    yes = random.random() < 0.5
    return yes, random.choice(YIELD if yes else REFUSE)
