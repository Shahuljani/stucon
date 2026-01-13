import os
import uuid
from flask import request, jsonify
from flask_cors import cross_origin
from models import get_db

# ✅ NEW Gemini SDK (CORRECT)
from google import genai
from google.genai import types

# 🔐 Gemini API Key
client = genai.Client(
    api_key="AIzaSyAXn-Krs6NrxopdP5htnVsJV80fOgShZ5E"
)

UPLOAD_FOLDER = "temp_uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def register_routes(app):

    # ---------------- JOB ROUTES ---------------- #

    @app.route("/api/jobs", methods=["GET"])
    @cross_origin()
    def get_jobs():
        conn = get_db()
        jobs = conn.execute("SELECT * FROM jobs").fetchall()
        conn.close()
        return jsonify([dict(job) for job in jobs])

    @app.route("/api/jobs", methods=["POST"])
    @cross_origin()
    def add_job():
        data = request.json
        conn = get_db()
        conn.execute(
            "INSERT INTO jobs (title, company, description, link) VALUES (?,?,?,?)",
            (data["title"], data["company"], data["description"], data["link"])
        )
        conn.commit()
        conn.close()
        return jsonify({"message": "Job added"})

    @app.route("/api/jobs/<int:id>", methods=["DELETE"])
    @cross_origin()
    def delete_job(id):
        conn = get_db()
        conn.execute("DELETE FROM jobs WHERE id=?", (id,))
        conn.commit()
        conn.close()
        return jsonify({"message": "Job deleted"})

    # ---------------- ATS ROUTE (GEMINI 2.5 FLASH) ---------------- #

    @app.route("/api/ats", methods=["POST"])
    @cross_origin()
    def ats_checker():

        if "resume" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["resume"]
        ext = file.filename.split(".")[-1].lower()

        if ext not in ["pdf", "docx"]:
            return jsonify({"error": "Only PDF or DOCX allowed"}), 400

        filename = f"{uuid.uuid4()}.{ext}"
        file_path = os.path.join(UPLOAD_FOLDER, filename)
        file.save(file_path)

        try:
            # 🔥 Read raw file bytes (Gemini understands PDF natively)
            with open(file_path, "rb") as f:
                file_bytes = f.read()

            prompt = """
You are an Applicant Tracking System (ATS).

Analyze the resume and provide:

1. ATS Score (0–100)
2. Key strengths
3. Weaknesses
4. Missing or weak keywords
5. Clear, actionable improvements

Respond in clean bullet points.
"""

            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=[
                    types.Part.from_bytes(
                        data=file_bytes,
                        mime_type="application/pdf"
                    ),
                    prompt
                ]
            )

            return jsonify({
                "analysis": response.text
            })

        except Exception as e:
            return jsonify({"error": str(e)}), 500

        finally:
            # 🧹 ALWAYS delete file after processing
            if os.path.exists(file_path):
                os.remove(file_path)
