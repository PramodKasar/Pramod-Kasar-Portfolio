from flask import Flask, render_template

import content

app = Flask(__name__)


@app.route("/")
def home():
    p = content.PROFILE
    name = f"{p['firstName']} {p['lastName']}".strip() or "Your Name"
    title = content.roles[0] if content.roles else "Your Job Title"
    data = {k: getattr(content, k) for k in
            ("PROFILE", "roles", "STATS", "STACK", "EXPERIENCE", "PROJECTS", "CERTS")}
    return render_template(
        "index.html",
        page_title=f"{name} — {title}",
        description=p["intro"] or "A short description of you and your work.",
        **data,
    )


if __name__ == "__main__":
    app.run(debug=True)
