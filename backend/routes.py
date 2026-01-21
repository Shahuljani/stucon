import os
import uuid
import subprocess
from flask import request, jsonify, send_file
from flask_cors import cross_origin
from models import get_db
from dotenv import load_dotenv

# ✅ Load environment variables
load_dotenv()

# ---------------- GEMINI SETUP ---------------- #

from google import genai
from google.genai import types

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env file")

client = genai.Client(api_key=GEMINI_API_KEY)

# ---------------- UPLOAD FOLDER ---------------- #

UPLOAD_FOLDER = "temp_uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# ---------------- IMAGE / BG LIBRARIES ---------------- #

from PIL import Image
from rembg import remove
from io import BytesIO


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

            return jsonify({"analysis": response.text})

        except Exception as e:
            return jsonify({"error": str(e)}), 500

        finally:
            if os.path.exists(file_path):
                os.remove(file_path)

    # ---------------- FILE CONVERTER ROUTE (DOC → PDF ONLY) ---------------- #

    @app.route("/api/convert", methods=["POST"])
    @cross_origin()
    def convert_file():

        if "file" not in request.files:
            return jsonify({"error": "No file uploaded"}), 400

        file = request.files["file"]
        convert_type = request.form.get("type")

        if convert_type != "doc_to_pdf":
            return jsonify({"error": "Only DOC to PDF supported"}), 400

        ext = file.filename.split(".")[-1].lower()
        if ext != "docx":
            return jsonify({"error": "Only DOCX files allowed"}), 400

        uid = str(uuid.uuid4())
        input_path = os.path.join(UPLOAD_FOLDER, f"{uid}.docx")
        output_path = os.path.join(UPLOAD_FOLDER, f"{uid}.pdf")

        file.save(input_path)

        try:
            subprocess.run(
                [
                    r"C:\Program Files\LibreOffice\program\soffice.exe",
                    "--headless",
                    "--convert-to",
                    "pdf",
                    input_path,
                    "--outdir",
                    UPLOAD_FOLDER
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL
            )

            return send_file(output_path, as_attachment=True)

        except Exception as e:
            return jsonify({"error": str(e)}), 500

        finally:
            for f in os.listdir(UPLOAD_FOLDER):
                try:
                    os.remove(os.path.join(UPLOAD_FOLDER, f))
                except:
                    pass

    # ---------------- REMOVE BACKGROUND ROUTE ---------------- #

    @app.route("/api/remove-bg", methods=["POST"])
    @cross_origin()
    def remove_background():

        if "image" not in request.files:
            return jsonify({"error": "No image uploaded."}), 400

        file = request.files["image"]
        ext = file.filename.split(".")[-1].lower()

        if ext not in ["png", "jpg", "jpeg"]:
            return jsonify({"error": "Only PNG/JPG allowed"}), 400

        try:
            input_image = Image.open(file).convert("RGBA")
            output_image = remove(input_image)

            buf = BytesIO()
            output_image.save(buf, format="PNG")
            buf.seek(0)

            return send_file(
                buf,
                mimetype="image/png",
                as_attachment=True,
                download_name="bg_removed.png"
            )

        except Exception as e:
            return jsonify({"error": str(e)}), 500
