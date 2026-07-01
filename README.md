Verificador de Chapas MERCOSUR 🇵🇾

Aplicación web construida con Flask y HTML/CSS/JS que valida si un
número de chapa cumple con el formato de la Patente MERCOSUR utilizado en
Paraguay (4 letras + 3 números, ej. `ABCD123`).

La interfaz muestra una vista previa animada tipo placa real que se
actualiza mientras se escribe, y un registro con el historial de
verificaciones realizadas.

Características

- Validación en tiempo real vía backend en Python
- Interfaz responsive con vista previa de la chapa
- Registro de verificaciones (historial en la sesión)
- Sin dependencias de frontend pesadas (JS vanilla)

Cómo correrlo

\`\`\`bash
pip install flask
python app.py
\`\`\`

Abrí `http://127.0.0.1:5000` en el navegador.
