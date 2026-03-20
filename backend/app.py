from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
import mysql.connector
import pandas as pd
from fpdf import FPDF 

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",  
    database="dashboard"
)
cursor = db.cursor(dictionary=True)

@app.route("/products", methods=["GET"])
def get_products():
    cursor.execute("SELECT * FROM products")
    products = cursor.fetchall()
    return jsonify(products)

@app.route("/product/<int:product_id>", methods=["GET"])
def get_product_by_id(product_id):
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM products WHERE id = %s", (product_id,))
    product = cursor.fetchone()

    if not product:
        return jsonify({"error": "Product not found"}), 404

    total_cost = (
        (product.get("requirement_cost") or 0) +
        (product.get("design_cost") or 0) +
        (product.get("coding_cost") or 0) +
        (product.get("testing_cost") or 0) +
        (product.get("maintenance_cost") or 0)
    )

    if total_cost == 0:
        total_cost = 1 

    thresholds = {
        "requirement": 0.05,
        "design": 0.10,
        "coding": 0.20,
        "testing": 0.10
    }

    def meets(cost, threshold):
        return (cost or 0) / total_cost >= threshold

    requirement_done = meets(product.get("requirement_cost"), thresholds["requirement"])
    design_done = requirement_done and meets(product.get("design_cost"), thresholds["design"])
    coding_done = design_done and meets(product.get("coding_cost"), thresholds["coding"])
    testing_done = coding_done and meets(product.get("testing_cost"), thresholds["testing"])

    try:
        planned = float(str(product.get("timeline_planned", "0")).split()[0])
        actual = float(str(product.get("actual_duration", "0")).split()[0])
        duration_ok = actual >= (0.9 * planned)
    except Exception:
        duration_ok = False

    delivery_done = testing_done and duration_ok


    product["requirement_done"] = requirement_done
    product["design_done"] = design_done
    product["coding_done"] = coding_done
    product["testing_done"] = testing_done
    product["delivery_done"] = delivery_done

    return jsonify(product)


@app.route("/export/excel", methods=["GET"])
def export_excel():
    cursor.execute("SELECT * FROM products")
    products = cursor.fetchall()
    df = pd.DataFrame(products)
    file_path = "products.xlsx"
    df.to_excel(file_path, index=False)
    return send_file(file_path, as_attachment=True)

@app.route("/export/pdf", methods=["GET"])
def export_pdf():
    cursor.execute("SELECT * FROM products")
    products = cursor.fetchall()

    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=10)
    pdf.cell(200, 10, txt="Software Products Report", ln=True, align='C')
    
    for product in products:
        pdf.ln(5)
        for key, value in product.items():
            pdf.cell(200, 5, txt=f"{key.capitalize()}: {value}", ln=True)

    file_path = "products.pdf"
    pdf.output(file_path)
    return send_file(file_path, as_attachment=True)

if __name__ == "__main__":
    app.run(debug=True)
