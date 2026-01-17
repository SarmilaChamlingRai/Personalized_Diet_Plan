from Database.Config import db


class Diet(db.Model):
    __tablename__ = "diet"
    id = db.Column(db.Integer, primary_key = True)
    meal_type = db.Column(db.String(50))
    food_name = db.Column(db.String(100))
    calories = db.Column(db.Float)

def predict_diet_category(image_path):
    """
    Dummy function - replace with actual ML prediction logic.
    """

    return "High Protein Meal"