function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Coluna esquerda */}
          <div className="col-md-6 d-flex align-items-center gap-3 flex-wrap">
            {/* Texto em vermelho */}
            <span
              style={{
                color: "red",
                fontWeight: "bold",
                fontSize: "18px",
                whiteSpace: "nowrap", // impede quebra de linha
              }}
            >
              Desenvolvido por Guiisanttos dev
            </span>

            {/* Foto */}
            <img
              src="/gui.jpg"
              alt="Foto do desenvolvedor"
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid white",
              }}
            />

            {/* GitHub Azul */}
            <a
              href="https://github.com/guisanttosdev"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
                alt="GitHub"
                style={{
                  width: "35px",
                  height: "35px",
                  filter:
                    "invert(29%) sepia(100%) saturate(5000%) hue-rotate(190deg) brightness(95%) contrast(100%)",
                }}
              />
            </a>

          </div>

          {/* Coluna direita */}

          <div className="col-md-6 text-md-end text-center mt-3 mt-md-0">
            <p className="mb-1"> © 2025 Todos Direitos Reservados </p>
            <p className="mb-1">📍 Rua Exemplo, 123 - Centro, Sua Cidade</p>
            <p className="mb-1">📞 (11) 99999-9999 | WhatsApp</p>
            <p className="mb-0">⏰ Seg a Sex: 9h às 18h | Sáb: 9h às 13h</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
