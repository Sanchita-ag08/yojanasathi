from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "YojanaSaathi Backend Running!"
    }
@app.get("/opportunities")
def get_opportunities():
    return [
        {
            "id": 1,
            "name": "Demo Merit Scholarship",
            "category": "Merit",
            "benefit": 20000,
            "is_simulated": True
        },
        {
            "id": 2,
            "name": "Demo Welfare Scholarship",
            "category": "Welfare",
            "benefit": 15000,
            "is_simulated": True
        }
    ]
from pydantic import BaseModel


class StudentProfile(BaseModel):
    education: str
    state: str
    annualIncome: int
    category: str


@app.post("/evaluate")
def evaluate_eligibility(profile: StudentProfile):

    results = []

    # Demo Scholarship 1
    if profile.education in ["UG", "PG"]:
        results.append({
            "name": "Demo Merit Scholarship",
            "status": "Matched",
            "reason": "Education level matches demo criteria."
        })
    else:
        results.append({
            "name": "Demo Merit Scholarship",
            "status": "Not Matched",
            "reason": "UG or PG education required in demo rules."
        })

    # Demo Scholarship 2
    if profile.annualIncome <= 250000:
        results.append({
            "name": "Demo Welfare Scholarship",
            "status": "Matched",
            "reason": "Income meets the demo income criterion."
        })
    else:
        results.append({
            "name": "Demo Welfare Scholarship",
            "status": "Not Matched",
            "reason": "Income exceeds the demo income limit."
        })

    return {
        "results": results,
        "is_simulated": True
    }
@app.get("/combos")
def find_combos():

    scholarships = [
        {
            "name": "Demo Merit Scholarship",
            "category": "Merit",
            "benefit": 20000
        },
        {
            "name": "Demo Welfare Scholarship",
            "category": "Welfare",
            "benefit": 15000
        },
        {
            "name": "Demo Second Merit Scholarship",
            "category": "Merit",
            "benefit": 10000
        }
    ]

    allowed = []
    blocked = []

    for i in range(len(scholarships)):
        for j in range(i + 1, len(scholarships)):

            first = scholarships[i]
            second = scholarships[j]

            if first["category"] == "Merit" and second["category"] == "Merit":
                blocked.append({
                    "combo": [first["name"], second["name"]],
                    "reason": "Demo rule: Two merit scholarships cannot be combined."
                })
            else:
                allowed.append({
                    "combo": [first["name"], second["name"]],
                    "total_benefit": first["benefit"] + second["benefit"]
                })

    return {
        "allowed_combinations": allowed,
        "blocked_combinations": blocked,
        "is_simulated": True
    }
@app.get("/documents")
def get_documents():
    return {
        "documents": [
            {
                "name": "Income Certificate",
                "priority": "High",
                "reason": "Required for income-based eligibility."
            },
            {
                "name": "Previous Year Marksheet",
                "priority": "High",
                "reason": "Used to verify academic performance."
            },
            {
                "name": "Domicile Certificate",
                "priority": "Medium",
                "reason": "May be required to verify state eligibility."
            },
            {
                "name": "Category Certificate",
                "priority": "Medium",
                "reason": "Required only for applicable category-based schemes."
            }
        ],
        "is_simulated": True
    }
@app.get("/deadlines")
def get_deadlines():
    return {
        "deadlines": [
            {
                "name": "Demo Merit Scholarship",
                "deadline": "2027-01-15",
                "status": "Closing Soon"
            },
            {
                "name": "Demo Welfare Scholarship",
                "deadline": "2027-02-28",
                "status": "Upcoming"
            }
        ],
        "is_simulated": True
    }