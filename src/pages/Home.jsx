import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function Home() {
  return (
    <>
      {/* Conteúdo central */}
      <div className="container-fluid text-center py-3">
        <img 
          src="/logo.jpg" 
          alt="Logo do site"
          className="mb-2"
          style={{ 
            width: "120px", 
            height: "120px", 
            objectFit: "cover",
            borderRadius: "50%",
            border: "2px solid",
          }} 
        />
        <h1>Bem-vindo a Óptica Visualize</h1>
        <p>Explore nossos produtos e serviços</p>
      </div>

      {/* Carrossel */}
      <div 
        id="mediaCarousel" 
        className="carousel slide mb-5" 
        data-bs-ride="carousel"
        style={{ marginBottom: "80px" }}
      >
        <div className="carousel-inner">
          {/* Slide 1 */}
          <div className="carousel-item active">
            <video
              className="d-block w-100"
              src="/video1.mp4"   
              autoPlay
              muted
              loop
              playsInline
              style={{
                height: "400px",
                objectFit: "cover"
              }}
            />
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src="/imagem1.jpg"
              className="d-block w-100"
              alt="Imagem 1"
              style={{
                height: "400px",
                objectFit: "cover"
              }}
            />
          </div>
        </div>

        {/* Controles */}
        <button className="carousel-control-prev" type="button" data-bs-target="#mediaCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#mediaCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Próximo</span>
        </button>
      </div>
    </>
  );
}

export default Home;
