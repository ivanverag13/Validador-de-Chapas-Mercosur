from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


# --- Tu código, sin modificaciones ---
def valid(c):
    for character in c:
        if not character.isalnum():
            return False
    cambio = 0
    for d in range(len(c) - 1):
        if c[d].isalpha() != c[d + 1].isalpha():
            cambio += 1
        if cambio > 1:
            return False

    if c[:3].isdigit():
        return False
    if c[4:6].isalpha():
        return False
    if len(c) != 7:
        return False
    else:
        return True
    cambio = 0
# --- Fin de tu código ---


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/validar", methods=["POST"])
def validar():
    data = request.get_json(silent=True) or {}
    chapa = (data.get("chapa") or "").strip().upper()
    resultado = valid(chapa)
    return jsonify({"chapa": chapa, "valida": resultado})


if __name__ == "__main__":
    app.run(debug=True)
