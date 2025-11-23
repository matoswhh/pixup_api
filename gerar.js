import axios from "axios";

const PIXUP_API_KEY = "7f89d83944144f540b4120d449e114d14760806517bd875b2a001a61cb80e169";

export default async function handler(req, res) {
  try {
    const { valor, descricao } = req.query;

    if (!valor) {
      return res.status(400).json({ erro: "Informe o valor" });
    }

    const response = await axios.post(
      "https://api.pixup.com.br/pix/qrcode",
      {
        valor: Number(valor),
        descricao: descricao || "Pagamento"
      },
      {
        headers: {
          Authorization: `Bearer ${PIXUP_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.status(200).json(response.data);

  } catch (err) {
    res.status(500).json({ erro: err.response?.data || err.message });
  }
}
